#!/bin/bash
# Diagnose GameServer with FreeTDS: ODBC trace + window list (MessageBox?)
set -u
export DISPLAY=:99
export WINEARCH=win32
export WINEPREFIX=/opt/servers/wineprefix32
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n;msdasql=n;odbc32=b"
LOG=/tmp/gsdiag2; rm -rf "$LOG"; mkdir -p "$LOG"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 & sleep 1; fi
echo "=== install x11-utils (xwininfo) + freetds ==="
apt-get update -qq >/dev/null 2>&1
apt-get install -y -qq x11-utils unixodbc tdsodbc freetds-bin >/dev/null 2>&1
echo "xwininfo: $(command -v xwininfo)"
TDSLIB=$(find / -name 'libtdsodbc.so*' 2>/dev/null | head -1)
printf '[FreeTDS]\nDescription=FreeTDS\nDriver=%s\n' "$TDSLIB" > /etc/odbcinst.ini
printf '[172.29.0.10,1433]\nDriver=FreeTDS\nServer=172.29.0.10\nPort=1433\nTDS_Version=7.4\nClientCharset=UTF-8\nDatabase=THTreasureDB\n' > /etc/odbc.ini
export ODBCINI=/etc/odbc.ini ODBCSYSINI=/etc
echo "isql: $(echo 'SELECT 1' | isql -v '172.29.0.10,1433' sa 'MtRoot2026Xz9!' 2>&1 | grep -c Connected)"
echo "=== GameServer with +odbc trace $(date +%T) ==="
cd /opt/hp/Unicode || exit 9
WINEDEBUG=+odbc,err+fixme wine GameServer.exe /ServerID:470 >"$LOG/game.log" 2>&1 &
sleep 20
echo "=== X window tree ==="
xwininfo -root -tree 2>&1 | head -30
echo "=== ss ==="
ss -lnt | grep -E ":100[0-9][0-9]" || echo "no game port"
echo "=== ps ==="
ps aux | grep -iE "GameServer|\.exe" | grep -v grep | awk '{printf "pid=%-7s rss=%-8s %s\n",$2,$6,substr($0,index($0,$11),60)}' | head -8
echo "=== ODBC trace lines ==="
grep -a "odbc" "$LOG/game.log" | tail -30
echo "=== errors ==="
grep -a "err:" "$LOG/game.log" | grep -vE "vulkan|ntoskrnl|setupapi|winebth" | tail -12
echo "=== non-fixme non-err ==="
grep -avE "fixme:|err:|setupapi|ntoskrnl|winebth|vulkan|odbc" "$LOG/game.log" | tail -10
cp "$LOG"/*.log /var/log/mtmjhl/ 2>/dev/null
wineserver -k 2>/dev/null
echo "=== GSDIAG2_DONE $(date +%T) ==="
