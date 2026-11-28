#!/bin/bash
# 系统化测试密码规则 + 抓取失败提示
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
  local H=$(hashpw "$1")
  docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -Q "SET NOCOUNT ON; UPDATE THTreasureDB.dbo.sys_user SET password='$H' WHERE login_name='thinkge'" >/dev/null
}
attempt() {
  local pwd=$1
  CJ=/tmp/cj_bat.txt; rm -f $CJ
  curl -s -c "$CJ" -o /dev/null "$BASE/a/login"
  curl -s -b "$CJ" -c "$CJ" -o /dev/null "$BASE/servlet/validateCodeServlet"
  local code=$(curl -s -b "$CJ" -c "$CJ" "$BASE/_captcha_probe.jsp" | tr -d ' \r\n\t')
  local res=$(curl -s -b "$CJ" -c "$CJ" -D - -o /tmp/bat_body.html \
     --data-urlencode "username=thinkge" --data-urlencode "password=$pwd" \
     --data-urlencode "validateCode=$code" --data-urlencode "language=1" "$BASE/a/login" | grep -E '^HTTP|^Location' | tr '\r\n' '  ')
  echo "[$pwd] => $res"
  grep -F 'msg:' /tmp/bat_body.html | head -2
}

echo "=== A) 先看已知失败页的 msg 提示 ==="
setpw 'MtAdmin2026!'
attempt 'MtAdmin2026!'

echo "=== B) 密码矩阵 ==="
for p in 'Admin123456' 'Abcd123456' 'Abcdef123456' 'Test123456' 'Password123' 'Mjhl2026' 'Admin2026' 'Admin1234567' 'abc123456' '888888' 'Admin123456'; do
  setpw "$p"
  attempt "$p"
done
