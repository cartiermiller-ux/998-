#!/bin/bash
# GS diag 5: DSN Database=THPlatformDB (Wine odbc32 cannot switch catalog via Initial Catalog)
set -u
export DISPLAY=:99
export WINEARCH=win32
export WINEPREFIX=/opt/servers/wineprefix32
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n;msdasql=n;odbc32=b"
LOG=/tmp/gsd5; rm -rf "$LOG"; mkdir -p "$LOG"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 & sleep 1; fi
apt-get update -qq >/dev/null 2>&1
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
echo "=== GameServer run $(date +%T) ==="
cd /opt/hp/Unicode || exit 9
WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >"$LOG/game.log" 2>&1 &
sleep 22
echo "=== ss ==="
ss -lnt | grep -E ":100[0-9][0-9]" && echo "*** 10066 LISTENING ***" || echo "no game port"
echo "=== ps ==="
ps aux | grep -i "GameServer.exe" | grep -v grep | awk '{printf "pid=%s rss=%s\n",$2,$6}'
echo "=== screenshot ==="
xwd -root -silent -out /tmp/root.xwd 2>/dev/null && convert /tmp/root.xwd /var/log/mtmjhl/gs_screen5.png 2>/dev/null && echo saved
echo "=== errors ==="
grep -a "err:" "$LOG/game.log" | grep -vE "vulkan|ntoskrnl|setupapi|winebth" | tail -10
echo "=== windows ==="
xwininfo -root -tree 2>/dev/null | grep -E "GameServer|游戏" | head -5
wineserver -k 2>/dev/null
echo "=== GSDIAG5_DONE $(date +%T) ==="
