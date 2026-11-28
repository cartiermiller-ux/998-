#!/bin/bash
# 查看登录失败页面的真实错误信息（用固定字符串匹配，避免正则/引号问题）
set -u
W=/www/docker/mtmjhl/web/webapp
BASE=http://127.0.0.1:8095
CAPJSP=$W/_captcha_probe.jsp
SQLCMD=/opt/mssql-tools18/bin/sqlcmd
SAPASS='MtRoot2026Xz9!'
cat > "$CAPJSP" <<'JSPEOF'
<%@ page contentType="text/plain;charset=UTF-8" %><% Object c = session.getAttribute("validateCode"); out.print(c == null ? "NULL" : c.toString()); %>
JSPEOF
chmod 644 "$CAPJSP"
trap 'rm -f "$CAPJSP"' EXIT

hashpw() {
  python2 - "$1" <<'PYEOF'
import sys, hashlib, os, binascii
plain = sys.argv[1].encode()
salt = os.urandom(8)
h = hashlib.sha1(salt + plain).digest()
for _ in range(1023): h = hashlib.sha1(h).digest()
print(binascii.hexlify(salt) + binascii.hexlify(h))
PYEOF
}
H=$(hashpw 'MtAdmin2026!')
docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -Q "SET NOCOUNT ON; UPDATE THTreasureDB.dbo.sys_user SET password='$H' WHERE login_name='thinkge'" >/dev/null
echo "set hash=$H"
CJ=/tmp/cjz.txt; rm -f $CJ
curl -s -c "$CJ" -o /dev/null "$BASE/a/login"
curl -s -b "$CJ" -c "$CJ" -o /dev/null "$BASE/servlet/validateCodeServlet"
CODE=$(curl -s -b "$CJ" -c "$CJ" "$BASE/_captcha_probe.jsp" | tr -d ' \r\n\t')
echo "captcha=$CODE"
curl -s -b "$CJ" -c "$CJ" -o /tmp/fail.html -D /tmp/fail_head.txt --data-urlencode "username=thinkge" --data-urlencode 'password=MtAdmin2026!' --data-urlencode "validateCode=$CODE" --data-urlencode "language=1" "$BASE/a/login"
echo "=== headers ==="; cat /tmp/fail_head.txt
echo "=== fail.html 中与错误相关的行 ==="
python2 - <<'PYEOF'
import re
t = open('/tmp/fail.html', 'rb').read().decode('utf-8', 'replace')
# 打印包含常见错误关键字的行
keys = ['error', 'Error', 'message', 'Message', 'shiro', 'fail', 'Fail', 'code', 'alert', 'throw']
for ln in t.splitlines():
    s = ln.strip()
    if any(k in s for k in keys) and len(s) < 400:
        print(s[:380])
PYEOF
echo "=== DB 当前 hash ==="
docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -W -Q "SET NOCOUNT ON; SELECT password FROM THTreasureDB.dbo.sys_user WHERE login_name='thinkge'"
echo "=== 再试 Admin123456 对照 ==="
H2=$(hashpw 'Admin123456')
docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -Q "SET NOCOUNT ON; UPDATE THTreasureDB.dbo.sys_user SET password='$H2' WHERE login_name='thinkge'" >/dev/null
CJ=/tmp/cjz2.txt; rm -f $CJ
curl -s -c "$CJ" -o /dev/null "$BASE/a/login"
curl -s -b "$CJ" -c "$CJ" -o /dev/null "$BASE/servlet/validateCodeServlet"
CODE=$(curl -s -b "$CJ" -c "$CJ" "$BASE/_captcha_probe.jsp" | tr -d ' \r\n\t')
curl -s -o /dev/null -D - -b "$CJ" -c "$CJ" --data-urlencode "username=thinkge" --data-urlencode 'password=Admin123456' --data-urlencode "validateCode=$CODE" --data-urlencode "language=1" "$BASE/a/login" | grep -E 'HTTP|Location'
