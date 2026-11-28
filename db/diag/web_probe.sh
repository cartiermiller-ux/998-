#!/bin/bash
# 探测后台登录页/验证码入口
set -u
BASE=http://127.0.0.1:8095
echo "=== GET / ==="
curl -s -i --max-time 20 "$BASE/" | head -15
echo
echo "=== GET /a/login ==="
curl -s -c /tmp/wj.txt -o /tmp/wlogin.html -w 'HTTP %{http_code} size=%{size_download}\n' --max-time 20 "$BASE/a/login"
echo "--- 登录页里的 captcha/validateCode 引用 ---"
grep -oiE '(src|href|action)="[^"]*"' /tmp/wlogin.html | grep -iE 'captcha|valid|login|servlet' | head -20
grep -oiE 'validateCode[^"<> ]*' /tmp/wlogin.html | head -10
echo "--- form 片段 ---"
grep -oE '<form[^>]*>' /tmp/wlogin.html | head -3
grep -oE 'name="[a-zA-Z]+"[^>]*' /tmp/wlogin.html | head -10
echo "--- cookie ---"; cat /tmp/wj.txt
echo "=== 找 captcha 图片 URL 试探测 ==="
for u in /a/login/validateCode /servlet/validateCodeServlet /a/validateCode /validateCodeServlet /a/captcha; do
  code=$(curl -s -b /tmp/wj.txt -o /tmp/cap.bin -w '%{http_code}' --max-time 8 "$BASE$u")
  size=$(stat -c%s /tmp/cap.bin 2>/dev/null || echo 0)
  type=$(file -b /tmp/cap.bin 2>/dev/null | head -c 60)
  echo "$u -> $code size=$size type=$type"
  cp /tmp/cap.bin /tmp/cap_$(echo $u | tr '/' '_').bin 2>/dev/null
done
echo "=== 登录页 JS 里密码是否 md5/sha1 ==="
grep -oiE '[a-z_./]+\.js' /tmp/wlogin.html | sort -u | head -20
