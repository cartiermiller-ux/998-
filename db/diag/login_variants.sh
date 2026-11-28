#!/bin/bash
# 排查 POST /a/login 变体：看响应体错误信息
set -u
W=/www/docker/mtmjhl/web/webapp
BASE=http://127.0.0.1:8095
CAPJSP=$W/_captcha_probe.jsp
cat > "$CAPJSP" <<'JSPEOF'
<%@ page contentType="text/plain;charset=UTF-8" %><% Object c = session.getAttribute("validateCode"); out.print(c == null ? "NULL" : c.toString()); %>
JSPEOF
chmod 644 "$CAPJSP"
trap 'rm -f "$CAPJSP"' EXIT

try_login() {
  local label=$1; shift
  local cj=/tmp/cj_$label.txt
  rm -f "$cj"
  curl -s -c "$cj" -o /dev/null "$BASE/a/login"
  curl -s -b "$cj" -c "$cj" -o /dev/null "$BASE/servlet/validateCodeServlet"
  local code=$(curl -s -b "$cj" -c "$cj" "$BASE/_captcha_probe.jsp" | tr -d ' \r\n\t')
  echo "===== $label captcha=$code ====="
  curl -s -b "$cj" -c "$cj" -D /tmp/h_$label.txt -o /tmp/b_$label.html \
     --data-urlencode "username=thinkge" --data-urlencode "password=MtAdmin2026!" \
     --data-urlencode "validateCode=$code" "$@" "$BASE/a/login"
  head -6 /tmp/h_$label.txt
  echo "--- body size: $(stat -c%s /tmp/b_$label.html) ---"
  grep -oE '(用户名或密码不正确|验证码错误|msg:[^<]{0,80}|提交失败|登录成功|500 - )' /tmp/b_$label.html | head -5
}

try_login nolang
try_login lang1 --data-urlencode "language=1"
try_login lang0 --data-urlencode "language=0"
