#!/bin/bash
# Deep debug of GameServer.exe /ServerID:470 startup
set -u
export DISPLAY=:99
export WINEPREFIX=/opt/wineprefix
export WINEDLLOVERRIDES="mscoree,mshtml="
export WINEDEBUG=${WINEDEBUG:--all}
LOG=/tmp/game-dbg; rm -rf "$LOG"; mkdir -p "$LOG"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then
  Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 &
  sleep 1
fi
echo "=== wine builtin dll check (msado/oledb/odbc/sql) ==="
ls /opt/wine-stable/lib/wine/i386-windows/ | grep -iE "msado|oledb|odbc|sql|mdac" || echo "none i386-windows"
ls /opt/wine-stable/lib/wine/i386-windows/ | wc -l
echo
echo "=== start GameServer with WINEDEBUG=err+fixme ==="
cd /opt/hp/Unicode || exit 9
WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >"$LOG/game.log" 2>&1 &
GPID=$!
sleep 18
echo "=== X11 window tree ==="
xwininfo -root -tree 2>/dev/null | head -40
echo
echo "=== ss ==="
ss -lntp 2>/dev/null
echo "=== ps ==="
ps aux | grep -iE "GameServer|\.exe" | grep -v grep | awk '{printf "pid=%-7s rss=%-8s pcpu=%-5s %s\n", $2, $6, $3, substr($0, index($0,$11), 75)}'
echo
echo "=== game log: err lines (tail 40) ==="
grep -a "err:" "$LOG/game.log" | tail -40
echo "=== game log size / fixme count ==="
wc -l "$LOG/game.log"
grep -ac "fixme:" "$LOG/game.log" || true
echo "=== non-fixme/non-err lines ==="
grep -avE "fixme:|err:" "$LOG/game.log" | tail -30
echo "=== new files ==="
find /opt/hp/Unicode -newermt '-5 minutes' -type f 2>/dev/null | head -20
echo "=== old C++ server exe dir check for mfc140 dlls ==="
ls -la /opt/wineprefix/drive_c/windows/syswow64/mfc140u.dll 2>&1 | tail -1
kill $GPID 2>/dev/null
wineserver -k 2>/dev/null
echo "=== DONE $(date +%T) ==="
