#!/bin/bash
set -u
export DISPLAY=:99
export WINEPREFIX=/opt/wineprefix
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15,oledb32,oledb32r,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/tmp/xvfb.log 2>&1 & sleep 1; fi
echo "=== weird dirs inside hp/Unicode ==="
find /opt/hp/Unicode/ole32.dll /opt/hp/Unicode/rpcrt4.dll /opt/hp/Unicode/schannel.dll -maxdepth 3 2>/dev/null | head -20
echo "=== root entries matching system-ish names ==="
ls -1 /opt/hp/Unicode | grep -iE "^(ole|rpc|schannel|ntdll|msvcrt|msdart|oledb|sql|ado|odbc|ucrt|api-ms)" | head -30
echo
echo "=== TEST1: load native oledb32 with cwd=/opt/hp/Unicode, +loaddll ==="
cd /opt/hp/Unicode
WINEDEBUG=+loaddll wine 'C:\windows\syswow64\regsvr32.exe' /s 'C:\Program Files (x86)\Common Files\System\OLE DB\oledb32.dll' >/tmp/l1.log 2>&1
echo "rc=$?  loglines=$(wc -l < /tmp/l1.log)"
grep -aE "oledb32|Failed to load|cannot find|not found|not a valid|error" /tmp/l1.log | tail -30
echo
echo "=== TEST2: same cwd=/tmp ==="
cd /tmp
WINEDEBUG=+loaddll wine 'C:\windows\syswow64\regsvr32.exe' /s 'C:\Program Files (x86)\Common Files\System\OLE DB\oledb32.dll' >/tmp/l2.log 2>&1
echo "rc=$?  loglines=$(wc -l < /tmp/l2.log)"
grep -aE "oledb32|Failed to load|cannot find|not found|not a valid|error" /tmp/l2.log | tail -20
echo
echo "=== TEST3: try builtin oledb32 (remove from native override) with native msado15+sqloledb ==="
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15,sqloledb,msdart,dbnetlib,msdasql=n"
cd /opt/hp/Unicode
WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >/tmp/game-builtin-oledb.log 2>&1 &
sleep 18
ss -lnt | grep -E "100[0-9][0-9]" || echo "no 100xx listening"
grep -aE "err:|oledb|Provider|provider" /tmp/game-builtin-oledb.log | tail -20
wineserver -k 2>/dev/null
echo "=== DONE $(date +%T) ==="
