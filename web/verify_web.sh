#!/bin/bash
# =============================================================================
# JeeSite 后台验收：/a/login 200 + 验证码登录 E2E + 业务页面读 DB 验证
#   验证码获取方式：临时往容器 webapps/ROOT 放一个 _captcha_probe.jsp 读取
#   Shiro session 里的 validateCode（验证后立即删除，镜像本身不含）。
#   ★注意：POST /a/login 必须带 language=1，否则 Principal.language=null，
#     后续权限检查 UserUtils.getMenuList() 里 principal.getLanguage().equals("1")
#     抛 NPE → /a/ 500。
#   用法: ./verify_web.sh [登录名] [明文密码]
# =============================================================================
set -u
LOGIN=${1:-thinkge}
PLAIN=${2:-MtAdmin2026!}
BASE=http://127.0.0.1:8095
CJ=/tmp/verify_web_cookies.txt
PROBE_TMP=/tmp/_captcha_probe.jsp
cat > "$PROBE_TMP" <<'JSPEOF'
<%@ page contentType="text/plain;charset=UTF-8" %><% Object c = session.getAttribute("validateCode"); out.print(c == null ? "NULL" : c.toString()); %>
JSPEOF
echo "================ verify_web $(date) ================"
fail=0

echo "### 1) 容器状态 ###"
docker ps --filter name=mtmjhl-web --format '{{.Names}}\t{{.Status}}\t{{.Image}}\t{{.Ports}}'
echo "IP=$(docker inspect mtmjhl-web --format '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}')"

echo "### 2) /a/login 页面 ###"
code=$(curl -s -o /tmp/vw_login.html -w '%{http_code}' --max-time 20 "$BASE/a/login")
title=$(grep -oE '<title>[^<]*</title>' /tmp/vw_login.html | head -1)
echo "/a/login -> HTTP $code  $title"
[ "$code" = "200" ] || fail=1
curl -s -o /dev/null -w '/ -> HTTP %{http_code}\n' --max-time 10 "$BASE/"

echo "### 3) 放入临时验证码读取 JSP ###"
docker cp "$PROBE_TMP" mtmjhl-web:/usr/local/tomcat/webapps/ROOT/_captcha_probe.jsp
cleanup() { docker exec mtmjhl-web rm -f /usr/local/tomcat/webapps/ROOT/_captcha_probe.jsp 2>/dev/null; rm -f "$PROBE_TMP"; echo "[cleanup] probe removed"; }
trap cleanup EXIT

echo "### 4) 登录 E2E（验证码 + language=1） ###"
rm -f "$CJ"
curl -s -c "$CJ" -o /dev/null "$BASE/a/login"
curl -s -b "$CJ" -c "$CJ" -o /dev/null --max-time 15 "$BASE/servlet/validateCodeServlet"
CODE=$(curl -s -b "$CJ" -c "$CJ" --max-time 15 "$BASE/_captcha_probe.jsp" | tr -d ' \r\n\t')
echo "captcha=$CODE"
curl -s -b "$CJ" -c "$CJ" -D /tmp/vw_head.txt -o /tmp/vw_post.html \
  --data-urlencode "username=$LOGIN" --data-urlencode "password=$PLAIN" \
  --data-urlencode "validateCode=$CODE" --data-urlencode "language=1" --max-time 25 "$BASE/a/login"
head -1 /tmp/vw_head.txt
loc=$(grep -i '^Location:' /tmp/vw_head.txt | tr -d '\r')
echo "Location: $loc"
echo "$loc" | grep -q '/a?login' || { echo "ERROR: 登录失败"; fail=1; }

echo "### 5) 后台首页 /a/ ###"
code=$(curl -s -b "$CJ" -c "$CJ" -o /tmp/vw_index.html -w '%{http_code}' --max-time 25 "$BASE/a/")
echo "GET /a/ -> HTTP $code size=$(stat -c%s /tmp/vw_index.html)"
grep -q 'mainFrame' /tmp/vw_index.html && echo "首页含 mainFrame => 登录态有效" || { echo "ERROR: /a/ 非后台首页"; fail=1; }
grep -q '500 - ' /tmp/vw_index.html && { echo "ERROR: /a/ 500"; fail=1; }

echo "### 6) 业务页面（证明 jTDS 读 THTreasureDB 正常） ###"
for u in /a/sys/user /a/sys/role /a/sys/menu/treeData; do
  code=$(curl -s -b "$CJ" -o /tmp/vw_page.html -w '%{http_code}' --max-time 25 "$BASE$u")
  size=$(stat -c%s /tmp/vw_page.html)
  echo "GET $u -> HTTP $code size=$size"
  [ "$code" = "200" ] || fail=1
done
echo "--- /a/sys/user 页面关键内容 ---"
grep -oE '(thinkge|系统管理员|用户管理|姓名)' /tmp/vw_page.html | sort | uniq -c | head

echo "### 7) Tomcat 日志启动标志 ###"
docker logs mtmjhl-web 2>&1 | grep -E 'Server startup|dict load finished' | tail -3

if [ "$fail" = "0" ]; then echo "RESULT: WEB VERIFY PASS"; else echo "RESULT: WEB VERIFY FAIL"; fi
echo "================ done $(date) ================"
exit $fail
