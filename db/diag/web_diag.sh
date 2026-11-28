#!/bin/bash
# 查看 /a/ 500 详情 + 试探常见后台页面
set -u
BASE=http://127.0.0.1:8095
CJ=/tmp/jeesite_cookies.txt
echo "=== /a/ 500 body 关键片段 ==="
grep -oE '<title>[^<]*</title>|Exception[^<]{0,200}|错误[^<]{0,100}|<h[12][^>]*>[^<]{0,150}' /tmp/index.html | head -20
echo "--- body 头 40 行 ---"
head -c 3000 /tmp/index.html
echo
echo "=== 试试其他路径 ==="
for u in /a /a/index /a/sys/user /a/login /a/sys/menu/treeData /a/oa/oaNotify/self/count; do
  code=$(curl -s -b "$CJ" -c "$CJ" -o /tmp/t.html -w '%{http_code}' --max-time 15 "$BASE$u")
  size=$(stat -c%s /tmp/t.html)
  echo "$u -> $code size=$size"
  if [ "$code" != "200" ] && [ "$code" != "302" ]; then grep -oE 'Exception[^<]{0,150}|caused by[^<]{0,150}|<title>[^<]*' /tmp/t.html | head -3; fi
done
echo "=== catalina/jeesite 日志 ERROR ==="
ls -la /www/docker/mtmjhl/log/web/ /www/docker/mtmjhl/log/web/jeesite/ 2>/dev/null
tail -60 /www/docker/mtmjhl/log/web/jeesite/jeesite.log 2>/dev/null
echo "--- catalina.out ---"
tail -60 /www/docker/mtmjhl/log/web/catalina.out 2>/dev/null
echo "=== docker logs error ==="
docker logs mtmjhl-web 2>&1 | tail -30
