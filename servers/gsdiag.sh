#!/bin/bash
# Focused GameServer diagnostic in win32 prefix
set -u
export DISPLAY=:99
export WINEDEBUG=${WINEDEBUG:--all}
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15,oledb32,oledb32r,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n"
LOG=/tmp/gsdiag; rm -rf "$LOG"; mkdir -p "$LOG"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 & sleep 1; fi

export WINEARCH=win32
export WINEPREFIX=/opt/servers/wineprefix32

echo "=== 1) reg query in win32 prefix ==="
wine reg query 'HKCR\CLSID\{6C736DB1-BD94-11D0-8A23-00AA00B58E10}' 2>&1 | head -10
echo "=== 2) sqloledb dll info ==="
ls -la "$WINEPREFIX/drive_c/Program Files/Common Files/System/OLE DB/sqloledb.dll" 2>&1
echo "=== 3) load sqloledb via rundll32? (dependency check) ==="
WINEDEBUG=+loaddll wine 'C:\windows\system32\regsvr32.exe' /s 'C:\Program Files\Common Files\System\OLE DB\sqloledb.dll' >"$LOG/regsvr.log" 2>&1
echo "regsvr rc=$?"
grep -aE "err:module|Failed|not found|dependencies" "$LOG/regsvr.log" | head -15
echo "=== 4) run GameServer with +ole,+loaddll (25s) ==="
cd /opt/hp/Unicode
WINEDEBUG=+loaddll,+ole wine GameServer.exe "/ServerID:470" >"$LOG/game.log" 2>&1 &
GP=$!
sleep 25
echo "--- ss ---"
ss -lnt | grep -E ':100[0-9][0-9]' || echo "no game port"
echo "--- xwininfo tree (dialogs?) ---"
xwininfo -root -tree 2>/dev/null | head -30
echo "--- ole/loaddll errors ---"
grep -aE "err:ole|err:module|oledb|sqloledb|msado|apartment_add_dll" "$LOG/game.log" | head -40
echo "--- tail game.log ---"
tail -25 "$LOG/game.log"
kill $GP 2>/dev/null
wineserver -k 2>/dev/null
cp "$LOG"/*.log /var/log/mtmjhl/ 2>/dev/null
echo "=== GSDIAG_DONE $(date +%T) ==="
