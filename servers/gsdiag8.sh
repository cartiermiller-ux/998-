#!/bin/bash
# GS diag 8: try newer/alternative Wine (winehq-devel) to see if odbc32 behaviour changes
set -u
export DISPLAY=:99
export WINEARCH=win32
export WINEPREFIX=/opt/servers/wineprefix32
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n;msdasql=n;odbc32=b"
LOG=/tmp/gsd8; rm -rf "$LOG"; mkdir -p "$LOG"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 & sleep 1; fi
echo "=== current wine: $(wine --version) ==="
echo "=== install winehq-devel (timeout 400) $(date +%T) ==="
apt-get update -qq >/dev/null 2>&1
timeout 400 apt-get install -y -qq --install-recommends winehq-devel >"$LOG/apt.log" 2>&1
echo "apt rc=$?"
tail -5 "$LOG/apt.log"
echo "=== new wine: $(wine --version 2>&1) ==="
echo "=== install i386 ODBC + tools ==="
apt-get install -y -qq unixodbc:i386 tdsodbc:i386 libodbc2:i386 x11-utils x11-apps imagemagick >/dev/null 2>&1
TDS32=/usr/lib/i386-linux-gnu/odbc/libtdsodbc.so
cat > /etc/odbcinst.ini <<EOF
[FreeTDS]
Description=FreeTDS 32-bit
Driver=$TDS32
EOF
cat > /etc/odbc.ini <<EOF
[172.29.0.10,1433]
Driver=FreeTDS
Server=172.29.0.10
Port=1433
TDS_Version=7.4
ClientCharset=UTF-8
Database=THPlatformDB
EOF
export ODBCINI=/etc/odbc.ini ODBCSYSINI=/etc
echo "=== prefix upgrade / wineboot (may take 1-2 min) $(date +%T) ==="
timeout 240 wineboot -u >>"$LOG/wineboot.log" 2>&1
wineserver -k 2>/dev/null; sleep 1
echo "=== run GameServer $(date +%T) ==="
cd /opt/hp/Unicode || exit 9
WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >"$LOG/game.log" 2>&1 &
sleep 25
echo "=== ss ==="
ss -lnt | grep -E ":100[0-9][0-9]" && echo "*** 10066 LISTENING ***" || echo "no game port"
echo "=== errors ==="
grep -a "err:" "$LOG/game.log" | grep -vE "vulkan|ntoskrnl|setupapi|winebth" | tail -15
echo "=== screenshot ==="
xwd -root -silent -out /tmp/root.xwd 2>/dev/null && convert /tmp/root.xwd /var/log/mtmjhl/gs_screen8.png 2>/dev/null && echo saved
cp "$LOG"/*.log /var/log/mtmjhl/ 2>/dev/null
wineserver -k 2>/dev/null
echo "=== GSDIAG8_DONE $(date +%T) ==="
