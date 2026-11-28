#!/bin/bash
# 隔离测试：密码特殊字符 "!" 是否影响登录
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
setpw() {
  H=$(hashpw "$1")
  docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -Q "SET NOCOUNT ON; UPDATE THTreasureDB.dbo.sys_user SET password='$H' WHERE login_name='thinkge'" >/dev/null
  echo "$H"
}
attempt() {
  local pwd=$1
  CJ=/tmp/cj_t.txt; rm -f $CJ
  curl -s -c "$CJ" -o /dev/null "$BASE/a/login"
  curl -s -b "$CJ" -c "$CJ" -o /dev/null "$BASE/servlet/validateCodeServlet"
  local code=$(curl -s -b "$CJ" -c "$CJ" "$BASE/_captcha_probe.jsp" | tr -d ' \r\n\t')
  local out=$(curl -s -b "$CJ" -c "$CJ" -D - -o /dev/null --data-urlencode "username=thinkge" --data-urlencode "password=$pwd" --data-urlencode "validateCode=$code" --data-urlencode "language=1" "$BASE/a/login")
  echo "pwd=[$pwd] captcha=$code => $(echo "$out" | grep -E '^HTTP|^Location' | tr '\n' ' ')"
}

echo "=== 1) 设置 MtAdmin2026! ==="
setpw 'MtAdmin2026!' >/dev/null
attempt 'MtAdmin2026!'
attempt 'MtAdmin2026'

echo "=== 2) 设置 MtAdmin2026 ==="
setpw 'MtAdmin2026' >/dev/null
attempt 'MtAdmin2026'
attempt 'MtAdmin2026!'

echo "=== 3) 设置 Admin123456 ==="
setpw 'Admin123456' >/dev/null
attempt 'Admin123456'
