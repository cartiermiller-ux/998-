#!/bin/bash
# 后台登录 E2E（对运行中的容器；需容器内已有 _captcha_probe.jsp 读取验证码）
set -u
BASE=http://127.0.0.1:8095
LOGIN=${1:-thinkge}
PLAIN=${2:-MtAdmin2026!}
CJ=/tmp/cj_e2e.txt; rm -f $CJ
echo "=== E2E: GET /a/login ==="
curl -s -c "$CJ" -o /tmp/e2e_login.html -w 'HTTP %{http_code} size=%{size_download}\n' "$BASE/a/login"
echo "=== E2E: captcha ==="
curl -s -b "$CJ" -c "$CJ" -o /tmp/e2e_cap.jpg -w 'captcha HTTP %{http_code} size=%{size_download}\n' "$BASE/servlet/validateCodeServlet"
CODE=$(curl -s -b "$CJ" -c "$CJ" "$BASE/_captcha_probe.jsp" | tr -d ' \r\n\t')
echo "captcha_code=$CODE"
echo "=== E2E: POST /a/login ==="
curl -s -b "$CJ" -c "$CJ" -D /tmp/e2e_head.txt -o /tmp/e2e_body.html \
  --data-urlencode "username=$LOGIN" --data-urlencode "password=$PLAIN" \
  --data-urlencode "validateCode=$CODE" --data-urlencode "language=1" "$BASE/a/login"
grep -E 'HTTP|Location' /tmp/e2e_head.txt
echo "=== E2E: GET /a/ ==="
curl -s -b "$CJ" -c "$CJ" -o /tmp/e2e_index.html -w 'GET /a/ -> HTTP %{http_code} size=%{size_download}\n' "$BASE/a/"
grep -oE '(mainFrame|loginForm|500 - )' /tmp/e2e_index.html | sort | uniq -c
echo "=== E2E: GET /a/sys/user（读 DB） ==="
curl -s -b "$CJ" -o /tmp/e2e_user.html -w 'GET /a/sys/user -> HTTP %{http_code} size=%{size_download}\n' "$BASE/a/sys/user"
grep -oE '(thinkge|系统管理员|用户管理)' /tmp/e2e_user.html | sort | uniq -c
echo "=== E2E: GET /a/sys/menu/treeData（菜单树，来自 sys_menu） ==="
curl -s -b "$CJ" -o /tmp/e2e_menu.json -w 'GET /a/sys/menu/treeData -> HTTP %{http_code} size=%{size_download}\n' "$BASE/a/sys/menu/treeData"
head -c 300 /tmp/e2e_menu.json; echo
