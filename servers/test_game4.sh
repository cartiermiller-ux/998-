#!/bin/bash
# Experiment: move suspicious app-local Windows system DLLs out of the way, then test GameServe
set -u
export DISPLAY=:99
export WINEPREFIX=/opt/wineprefix
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15,oledb32,oledb32r,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n"
LOG=/tmp/game4; rm -rf "$LOG"; mkdir -p "$LOG"
echo "=== move app-local system dlls aside (if present) ==="
cd /opt/hp/Unicode || exit 9
for f in ole32.dll rpcrt4.dll schannel.dll; do
  if [ -f "$f" ]; then mv -v "$f" "$f.winebak"; fi
done
ls -la | grep -iE "ole32|rpcrt4|schannel" || true
echo "=== quick sanity: load native oledb32 via regsvr32 from this cwd ==="
xdpyinfo -display :99 >/dev/null 2>&1 || { Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 & sleep 1; }
WINEDEBUG=err+loaddll wine 'C:\windows\syswow64\regsvr32.exe' /s 'C:\Program Files (x86)\Common Files\System\OLE DB\oledb32.dll' 2>&1 | tail -5
echo "regsvr32-from-appdir rc=$?"
echo "=== start GameServer ==="
WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >"$LOG/game.log" 2>&1 &
sleep 20
echo "=== ss ==="
ss -lnt 2>/dev/null
echo "=== process ==="
ps aux | grep -i GameServer | grep -v grep | awk '{printf "pid=%s rss=%s pcpu=%s\n", $2, $6, $3}'
echo "=== errors ==="
grep -aE "err:|oledb|Provider|provider|SQL" "$LOG/game.log" | tail -30
echo "=== lines: $(wc -l < "$LOG/game.log") ==="
echo "=== new files ==="
find /opt/hp/Unicode -maxdepth 2 -newermt '-3 minutes' -type f 2>/dev/null | head -10
wineserver -k 2>/dev/null
echo "=== DONE $(date +%T) ==="
