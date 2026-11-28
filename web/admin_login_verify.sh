#!/bin/bash
# JeeSite 后台管理员密码重置 + 登录端到端验证
# 密码规则（反编译确认）：stored = hex(salt 8字节) + hex(SHA1^1024(salt+password))
# 用法: admin_login_verify.sh [明文密码] [登录名]
set -u
BASE_URL=${BASE_URL:-http://127.0.0.1:8095}
PLAIN=${1:-Admin123456}
LOGIN=${2:-thinkge}
SAPASS='MtRoot2026Xz9!'
SQLCMD=/opt/mssql-tools18/bin/sqlcmd
WEBAPP=/www/docker/mtmjhl/web/webapp
PROBE=$WEBAPP/_captcha_probe.jsp
CJ=/tmp/jeesite_cookies.txt
LOG=/www/docker/mtmjhl/log/web_login.log
mkdir -p /www/docker/mtmjhl/log
exec > >(tee -a "$LOG") 2>&1
echo "================ admin login verify $(date) ================"
sqlq() { docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -W -Q "$1"; }

echo "--- 1) 计算 JeeSite 密码哈希 (salt 8B + SHA1x1024) ---"
STORED=$(python2 - "$PLAIN" <<'PYEOF'
import sys, hashlib, os, binascii
plain = sys.argv[1].encode()
salt = os.urandom(8)
h = hashlib.sha1(salt + plain).digest()
for _ in range(1023):
    h = hashlib.sha1(h).digest()
print(binascii.hexlify(salt) + binascii.hexlify(h))
PYEOF
)
echo "stored_hash=$STORED"
if [ ${#STORED} -ne 56 ]; then echo "ERROR: hash generate failed (len=${#STORED})"; exit 1; fi

echo "--- 2) 重置 sys_user 密码 ---"
sqlq "SET NOCOUNT ON; UPDATE THTreasureDB.dbo.sys_user SET password='$STORED', login_flag='1', del_flag='0' WHERE login_name='$LOGIN'; SELECT id, login_name, name, password FROM THTreasureDB.dbo.sys_user WHERE login_name='$LOGIN'"

echo "--- 3) 放置临时 JSP 用于读取 session 验证码 ---"
cat > "$PROBE" <<'JSPEOF'
<%@ page contentType="text/plain;charset=UTF-8" %><% Object c = session.getAttribute("validateCode"); out.print(c == null ? "NULL" : c.toString()); %>
JSPEOF
chmod 644 "$PROBE"
cleanup() { rm -f "$PROBE"; echo "[cleanup] removed probe jsp"; }
trap cleanup EXIT

echo "--- 4) 等待 HTTP ---"
for i in $(seq 1 30); do
  code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 "$BASE_URL/a/login" 2>/dev/null)
  [ "$code" = "200" ] && break
  sleep 2
done
echo "/a/login -> $code"

echo "--- 5) 取验证码 ---"
rm -f "$CJ"
curl -s -c "$CJ" -o /dev/null --max-time 15 "$BASE_URL/a/login"
curl -s -b "$CJ" -c "$CJ" -o /tmp/captcha.jpg -w 'captcha_image: HTTP %{http_code} size=%{size_download}\n' --max-time 15 "$BASE_URL/servlet/validateCodeServlet"
CAPTCHA=$(curl -s -b "$CJ" -c "$CJ" --max-time 15 "$BASE_URL/_captcha_probe.jsp" | tr -d ' \r\n\t')
echo "captcha_code=$CAPTCHA"

echo "--- 6) POST /a/login ---"
# 注意：必须带 language 参数（登录页有 language select，默认 1=简体；缺省会导致 Principal.language=null，
# 后续权限检查 UserUtils.getMenuList() 里 principal.getLanguage().equals("1") 抛 NPE → /a/ 500）
curl -s -i -b "$CJ" -c "$CJ" \
  --data-urlencode "username=$LOGIN" \
  --data-urlencode "password=$PLAIN" \
  --data-urlencode "validateCode=$CAPTCHA" \
  --data-urlencode "language=1" \
  --data-urlencode "mobileLogin=false" \
  --max-time 25 "$BASE_URL/a/login" > /tmp/login_post.txt
head -20 /tmp/login_post.txt

echo "--- 7) 带 cookie 访问 /a/ ---"
curl -s -b "$CJ" -c "$CJ" -o /tmp/index.html -w 'GET /a/ -> HTTP %{http_code} size=%{size_download}\n' --max-time 25 "$BASE_URL/a/"
echo "页面关键字统计:"
grep -oE '(系统管理员|登录|loginForm|mainFrame|退出登录|我的面板|控制台)' /tmp/index.html | sort | uniq -c | head
echo "--- 判断 ---"
if grep -q 'loginForm' /tmp/index.html; then echo "RESULT: LOGIN FAILED (still login page)"; else echo "RESULT: LOGIN SUCCESS (admin page loaded)"; fi
echo "--- cookie ---"; grep -v '^#' "$CJ" | head
echo "================ done $(date) ================"
