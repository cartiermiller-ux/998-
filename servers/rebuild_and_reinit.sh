#!/bin/bash
# 1) rebuild image with final entrypoint  2) reinit win64 prefix  3) verify Go services
set -x
cd /www/docker/mtmjhl/servers || exit 1
echo "=== rebuild image $(date +%T) ==="
docker build -t mtmjhl-servers:latest . > build4.log 2>&1
echo "BUILD_EXIT=$?"
tail -4 build4.log
echo "=== reinit win64 prefix $(date +%T) ==="
docker run --rm --name mtmjhl-reinit \
  -v /www/docker/mtmjhl/servers:/opt/servers \
  --entrypoint bash mtmjhl-servers:latest /opt/servers/reinit_goprefix.sh 2>&1 | tail -25
echo "=== verify Go services $(date +%T) ==="
docker run --rm --name mtmjhl-verify --network mtmjhl-net \
  -v /www/docker/mtmjhl/servers:/opt/servers \
  -v /www/docker/mtmjhl/servers/hp:/opt/hp \
  --entrypoint bash mtmjhl-servers:latest -c '
    export DISPLAY=:99 WINEDEBUG=-all WINEDLLOVERRIDES="mscoree,mshtml="
    Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/tmp/x.log 2>&1 & sleep 1
    export WINEARCH=win64 WINEPREFIX=/opt/wineprefix
    cd /opt/hp/login
    wine server_centre.exe >/tmp/c.log 2>&1 &
    sleep 3
    wine server_login.exe >/tmp/l.log 2>&1 &
    sleep 2
    wine server_hall.exe -1 >/tmp/h.log 2>&1 &
    sleep 10
    echo "=== listening ports ==="
    ss -lnt | awk "NR>1{split(\$4,a,\":\"); print a[length(a)]}" | sort -n | uniq | tr "\n" " "; echo
    echo "=== registry lines ==="
    grep -a "监听\|大厅服务器启动\|注册成功" /tmp/c.log /tmp/l.log /tmp/h.log 2>/dev/null | tail -5
    wineserver -k 2>/dev/null
  ' 2>&1 | tail -20
echo "=== REBUILD_ALL_DONE $(date +%T) ==="
