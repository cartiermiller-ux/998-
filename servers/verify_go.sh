#!/bin/bash
export DISPLAY=:99
export WINEDEBUG=${WINEDEBUG:--all}
export WINEDLLOVERRIDES="mscoree,mshtml="
Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/tmp/x.log 2>&1 & sleep 1
export WINEARCH=win64 WINEPREFIX=/opt/wineprefix
echo "wine: $(wine --version)"; ls -la /opt/wineprefix | head -6
cd /opt/hp/login || exit 9
wine server_centre.exe >/var/log/mtmjhl/verify-centre.log 2>&1 &
sleep 4
wine server_login.exe >/var/log/mtmjhl/verify-login.log 2>&1 &
sleep 2
wine server_hall.exe -1 >/var/log/mtmjhl/verify-hall.log 2>&1 &
sleep 12
echo "=== ss -lnt ==="; ss -lnt
echo "=== ports ==="; ss -lnt | awk 'NR>1{split($4,a,":"); print a[length(a)]}' | sort -n | uniq | tr '\n' ' '; echo
echo "=== key log lines ==="
grep -aE "监听|大厅服务器启动|登录|注册成功|PONG" /var/log/mtmjhl/verify-*.log 2>/dev/null | tail -8
echo "=== errors ==="
grep -aE "panic|fatal|Failed|refused" /var/log/mtmjhl/verify-*.log 2>/dev/null | tail -5
wineserver -k 2>/dev/null
echo "=== VERIFY_DONE ==="
