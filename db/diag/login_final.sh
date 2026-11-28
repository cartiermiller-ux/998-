#!/bin/bash
# 重置后重启容器（清 ehcache 用户缓存）再验证登录；这是关键坑：JeeSite 缓存了 user 对象，改 DB 不重启不生效。
set -u
W=/www/docker/mtmjhl/web/webapp
BASE=http://127.0.0.1:8095
CAPJSP=$W/_captcha_probe.jsp
SQLCMD=/opt/mssql-tools18/bin/sqlcmd
SAPASS='MtRoot2026Xz9!'
PLAIN=${1:-MtAdmin2026!}
LOGIN=${2:-thinkge}
cat > "$CAPJSP" <<'JSPEOF'
<%@ page contentType="text/plain;charset=UTF-8" %><% Object c = session.getAttribute("validateCode"); out.print(c == null ? "NULL" : c.toString()); %>
JSPEOF
chmod 644 "$CAPJSP"
trap 'rm -f "$CAPJSP"' EXIT

echo "=== 1) 计算并写入哈希 ($PLAIN) ==="
H=$(python2 - "$PLAIN" <<'PYEOF'
import sys, hashlib, os, binascii
plain = sys.argv[1].encode()
salt = os.urandom(8)
h = hashlib.sha1(salt + plain).digest()
for _ in range(1023): h = hashlib.sha1(h).digest()
print(binascii.hexlify(salt) + binascii.hexlify(h))
PYEOF
)
echo "hash=$H"
docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -W -Q "SET NOCOUNT ON; UPDATE THTreasureDB.dbo.sys_user SET password='$H', login_flag='1', del_flag='0' WHERE login_name='$LOGIN'; SELECT login_name, password, login_flag, del_flag FROM THTreasureDB.dbo.sys_user WHERE login_name='$LOGIN'"

echo "=== 2) 重启 web 容器清用户缓存 ==="
docker restart mtmjhl-web >/dev/null
for i in $(seq 1 60); do
  code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 "$BASE/a/login" 2>/dev/null)
  [ "$code" = "200" ] && { echo "ready after ${i} polls (/a/login=200)"; break; }
  sleep 3
done

echo "=== 3) 登录（带 language=1） ==="
CJ=/tmp/cj_final.txt; rm -f $CJ
curl -s -c "$CJ" -o /dev/null "$BASE/a/login"
curl -s -b "$CJ" -c "$CJ" -o /dev/null "$BASE/servlet/validateCodeServlet"
CODE=$(curl -s -b "$CJ" -c "$CJ" "$BASE/_captcha_probe.jsp" | tr -d ' \r\n\t')
echo "captcha=$CODE"
curl -s -b "$CJ" -c "$CJ" -D /tmp/final_head.txt -o /tmp/final_body.html \
  --data-urlencode "username=$LOGIN" --data-urlencode "password=$PLAIN" \
  --data-urlencode "validateCode=$CODE" --data-urlencode "language=1" "$BASE/a/login"
grep -E 'HTTP|Location' /tmp/final_head.txt

echo "=== 4) 访问后台首页 /a/ ==="
curl -s -b "$CJ" -c "$CJ" -o /tmp/a_index.html -w 'GET /a/ -> HTTP %{http_code} size=%{size_download}\n' "$BASE/a/"
grep -oE '(mainFrame|我的面板|控制台|系统管理员|loginForm|500 - )' /tmp/a_index.html | sort | uniq -c | head

echo "=== 5) 业务页面：用户管理 /a/sys/user ==="
curl -s -b "$CJ" -c "$CJ" -o /tmp/a_user.html -w 'GET /a/sys/user -> HTTP %{http_code} size=%{size_download}\n' "$BASE/a/sys/user"
grep -oE '(用户管理|登录名|姓名|系统管理员|thinkge|分页|loginForm)' /tmp/a_user.html | sort | uniq -c | head

echo "=== 6) 业务页面：角色 /a/sys/role ==="
curl -s -b "$CJ" -o /tmp/a_role.html -w 'GET /a/sys/role -> HTTP %{http_code} size=%{size_download}\n' "$BASE/a/sys/role"
grep -oE '(角色管理|系统管理员|loginForm)' /tmp/a_role.html | sort | uniq -c | head
