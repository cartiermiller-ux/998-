#!/bin/bash
# Run GameServer and show ONLY oledb/sql-related lines + port check
set -u
export DISPLAY=:99
export WINEPREFIX=/opt/wineprefix
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15,oledb32,oledb32r,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n"
LOG=/tmp/game3; rm -rf "$LOG"; mkdir -p "$LOG"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then
  Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 &
  sleep 1
fi
cd /opt/hp/Unicode || exit 9
WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >"$LOG/game.log" 2>&1 &
sleep 20
echo "=== ss ==="
ss -lnt 2>/dev/null
echo "=== process ==="
ps aux | grep -i GameServer | grep -v grep | awk '{printf "pid=%s rss=%s pcpu=%s\n", $2, $6, $3}'
echo "=== ERRORS (grep) ==="
grep -aE "err:|oledb|SQL|Provider|provider|Unhandled|crash" "$LOG/game.log" | tail -40
echo "=== total log lines: $(wc -l < "$LOG/game.log") ==="
echo "=== last 15 raw ==="
tail -15 "$LOG/game.log"
wineserver -k 2>/dev/null
echo "=== DONE $(date +%T) ==="
