#!/bin/bash
export DISPLAY=:99
export WINEDEBUG=${WINEDEBUG:--all}
export WINEDLLOVERRIDES="mscoree,mshtml="
Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/tmp/x.log 2>&1 & sleep 1
export WINEARCH=win64 WINEPREFIX=/opt/wineprefix
echo "wine: $(wine --version)"; ls -la /opt/wineprefix | head -5
cd /opt/hp/login || exit 9
wine server_centre.exe >/var/log/mtmjhl/diag-centre.log 2>&1 &
sleep 10
echo "=== ss ==="; ss -lnt | head -12
echo "=== centre log head ==="; head -30 /var/log/mtmjhl/diag-centre.log
echo "=== file exists check ==="; ls -la /opt/hp/login/server_centre.exe
wineserver -k 2>/dev/null
echo "=== DIAG_DONE ==="
