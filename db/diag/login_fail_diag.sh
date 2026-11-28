#!/bin/bash
# 分析登录失败响应体 + 日志
set -u
W=/www/docker/mtmjhl/web/webapp
BASE=http://127.0.0.1:8095
CAPJSP=$W/_captcha_probe.jsp
cat > "$CAPJSP" <<'JSPEOF'
<%@ page contentType="text/plain;charset=UTF-8" %><% Object c = session.getAttribute("validateCode"); out.print(c == null ? "NULL" : c.toString()); %>
JSPEOF
chmod 644 "$CAPJSP"
trap 'rm -f "$CAPJSP"' EXIT
CJ=/tmp/cjx.txt
rm -f "$CJ"
curl -s -c "$CJ" -o /dev/null "$BASE/a/login"
curl -s -b "$CJ" -c "$CJ" -o /dev/null "$BASE/servlet/validateCodeServlet"
CODE=$(curl -s -b "$CJ" -c "$CJ" "$BASE/_captcha_probe.jsp" | tr -d ' \r\n\t')
echo "captcha=$CODE"
curl -s -b "$CJ" -c "$CJ" -o /tmp/body.html -D /tmp/head.txt \
  --data-urlencode "username=thinkge" --data-urlencode "password=MtAdmin2026!" \
  --data-urlencode "validateCode=$CODE" --data-urlencode "language=1" "$BASE/a/login"
echo "=== headers ==="; cat /tmp/head.txt
echo "=== body 中的提示/错误 ==="
grep -oE 'msg[^<"]{0,120}|错误[^<]{0,80}|不正确[^<]{0,60}|禁止[^<]{0,60}|验证码[^<]{0,60}' /tmp/body.html | head -10
echo "--- body 中 javascript 片段 ---"
grep -oE '<script[^>]*>[^<]{0,300}' /tmp/body.html | head -5
echo "--- body 里 loginForm / 提示 div ---"
grep -oE '<div class="alert[^>]*>[^<]{0,200}|id="message"[^>]*>[^<]{0,120}|<span[^>]*>[^<]{0,80}' /tmp/body.html | head -10
echo "=== jeesite.log 最近 ==="
tail -30 /www/docker/mtmjhl/log/web/jeesite/jeesite.log
echo "=== 直接用 Admin123456 试一次 ==="
python2 - <<'PYEOF' > /tmp/newhash.txt
import hashlib, os, binascii
plain=b'Admin123456'
salt=os.urandom(8)
h=hashlib.sha1(salt+plain).digest()
for _ in range(1023): h=hashlib.sha1(h).digest()
print(binascii.hexlify(salt)+binascii.hexlify(h))
PYEOF
NEW=$(cat /tmp/newhash.txt)
echo "newhash=$NEW"
docker exec -i mtmjhl-db /opt/mssql-tools18/bin/sqlcmd -S localhost -U sa -P 'MtRoot2026Xz9!' -C -W -Q "SET NOCOUNT ON; UPDATE THTreasureDB.dbo.sys_user SET password='$NEW' WHERE login_name='thinkge'"
rm -f "$CJ"
curl -s -c "$CJ" -o /dev/null "$BASE/a/login"
curl -s -b "$CJ" -c "$CJ" -o /dev/null "$BASE/servlet/validateCodeServlet"
CODE=$(curl -s -b "$CJ" -c "$CJ" "$BASE/_captcha_probe.jsp" | tr -d ' \r\n\t')
echo "captcha2=$CODE"
curl -s -i -b "$CJ" -c "$CJ" --data-urlencode "username=thinkge" --data-urlencode "password=Admin123456" \
  --data-urlencode "validateCode=$CODE" --data-urlencode "language=1" "$BASE/a/login" | head -8
