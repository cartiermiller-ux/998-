#!/bin/bash
# Test GameServer.exe /ServerID:470 (麻将胡了) under Wine, with vcrun prefix
set -u
export DISPLAY=:99
export WINEPREFIX=/opt/wineprefix
export WINEDLLOVERRIDES="mscoree,mshtml="
export WINEDEBUG=${WINEDEBUG:--all}
LOG=/tmp/game-test; mkdir -p "$LOG" /var/log/mtmjhl
SID=${1:-470}
if ! xdpyinfo -display :99 >/dev/null 2>&1; then
  Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 &
  sleep 1
fi
echo "wine: $(wine --version)  ServerID=$SID"
cd /opt/hp/Unicode || exit 9
echo "=== start $(date +%T) ==="
wine GameServer.exe "/ServerID:$SID" >"$LOG/game-$SID.log" 2>&1 &
GPID=$!
sleep 20
echo
echo "=== ss -lntp ==="
ss -lntp 2>/dev/null
echo "=== established connections ==="
ss -tnp 2>/dev/null | grep -E "ESTAB|SYN" | head -20
echo
echo "=== wine/game processes rss ==="
ps aux | grep -iE "GameServer|\.exe|wine" | grep -v grep | awk '{printf "pid=%-7s rss=%-8s pcpu=%-5s %s\n", $2, $6, $3, substr($0, index($0,$11), 75)}'
echo
echo "=== game stdout/stderr ==="
cat "$LOG/game-$SID.log" 2>/dev/null | tail -60
echo
echo "=== new files under Unicode (last 5 min) ==="
find /opt/hp/Unicode -maxdepth 2 -newermt '-5 minutes' -type f 2>/dev/null | head -30
echo "=== logs dir ==="
ls -lat /opt/hp/Unicode/logs 2>/dev/null | head -10
ls -lat /opt/hp/Unicode/dump 2>/dev/null | head -10
echo "=== killing ==="
kill $GPID 2>/dev/null
wineserver -k 2>/dev/null
sleep 1
echo "=== DONE $(date +%T) ==="
