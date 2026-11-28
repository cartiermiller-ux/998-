#!/bin/bash
# Test GameServer.exe with native MDAC overrides
set -u
export DISPLAY=:99
export WINEPREFIX=/opt/wineprefix
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15,oledb32,oledb32r,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n"
export WINEDEBUG=${WINEDEBUG:--all}
LOG=/tmp/game2; rm -rf "$LOG"; mkdir -p "$LOG" /var/log/mtmjhl
SID=${1:-470}
if ! xdpyinfo -display :99 >/dev/null 2>&1; then
  Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 &
  sleep 1
fi
echo "wine: $(wine --version) ServerID=$SID"
echo "WINEDLLOVERRIDES=$WINEDLLOVERRIDES"
cd /opt/hp/Unicode || exit 9
echo "=== start GameServer $(date +%T) ==="
WINEDEBUG=err+fixme wine GameServer.exe "/ServerID:$SID" >"$LOG/game.log" 2>&1 &
sleep 20
echo "=== X window tree ==="
xwininfo -root -tree 2>/dev/null | head -30
echo "=== ss -lntp ==="
ss -lntp 2>/dev/null
echo "=== established ==="
ss -tnp 2>/dev/null | grep ESTAB | head -10
echo "=== ps ==="
ps aux | grep -iE "GameServer|\.exe" | grep -v grep | awk '{printf "pid=%-7s rss=%-8s pcpu=%-5s %s\n", $2, $6, $3, substr($0, index($0,$11), 75)}'
echo "=== oledb/db related errors ==="
grep -aE "oledb|SQL|sql|db|DB|err:" "$LOG/game.log" | tail -30
echo "=== debugstr lines (app output) ==="
grep -a "debugstr" "$LOG/game.log" | tail -20
echo "=== new files ==="
find /opt/hp/Unicode -maxdepth 2 -newermt '-5 minutes' -type f 2>/dev/null | head -20
cp "$LOG/game.log" /var/log/mtmjhl/ 2>/dev/null
wineserver -k 2>/dev/null
echo "=== DONE $(date +%T) ==="
