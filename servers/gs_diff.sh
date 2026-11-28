#!/bin/bash
set -u
export DISPLAY=:99
LOG=/tmp/gsdiff; rm -rf $LOG; mkdir -p $LOG
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >$LOG/xvfb.log 2>&1 & sleep 1; fi
export WINEARCH=win32 WINEPREFIX=/opt/wineprefix32
SYS="$WINEPREFIX/drive_c/windows/system32"
for f in odbc32 odbcint sqlsrv32 dbnetlib crypt32 bcrypt ncrypt secur32 sspicli schannel; do
  [ -f /opt/servers/win32dll/$f.dll ] && cp -f /opt/servers/win32dll/$f.dll "$SYS/$f.dll"
done
export WINEDLLOVERRIDES="mscoree,mshtml=;odbc32=n,odbcint=n,sqlsrv32=n,dbnetlib=n,schannel=n;msado15=n,oledb32=n,oledb32r=n,msdaps=n,msdatl3=n,msdaosp=n,sqloledb=n,msdasql=n,msdart=n"
wineserver -k 2>/dev/null; sleep 1

echo "=== A) test_ado (known good) : crypto/dbnetlib loads ==="
cd /opt/servers
WINEDEBUG=+loaddll timeout 60 wine test_ado.exe "Provider=MSDASQL.1;DSN=MTMJHL;UID=sa;PWD=MtRoot2026Xz9!;" > $LOG/ado.log 2>&1
grep -aE "Open\(\)|ADO CONNECT|HRESULT" $LOG/ado.log | head -3
for m in schannel secur32 crypt32 bcrypt sspicli ncrypt sqlsrv32 dbnetlib odbc32 msdasql msado15; do
  line=$(grep -aiE "Loaded L.*\\\\${m}\.dll" $LOG/ado.log | head -1)
  echo "  ADO  $m -> $(echo "$line" | sed 's/.*: //' | head -c 80)"
done
wineserver -k 2>/dev/null; sleep 1

echo ""
echo "=== B) GameServer : same ==="
cd /opt/hp/Unicode
WINEDEBUG=+loaddll wine GameServer.exe /ServerID:470 > $LOG/game.log 2>&1 &
GP=$!
sleep 20
for m in schannel secur32 crypt32 bcrypt sspicli ncrypt sqlsrv32 dbnetlib odbc32 msdasql msado15; do
  line=$(grep -aiE "Loaded L.*\\\\${m}\.dll" $LOG/game.log | head -1)
  echo "  GS   $m -> $(echo "$line" | sed 's/.*: //' | head -c 80)"
done
echo "--- GS errors ---"
grep -aE "err:module|err:ole|err:secur32|err:schannel|SSL Security|SECCreate" $LOG/game.log | tail -10
echo "--- GS dbnetlib/schannel related all lines ---"
grep -aiE "dbnetlib|schannel|secur32" $LOG/game.log | tail -15 | cut -c1-160
echo "--- ss ---"
ss -lnt 2>/dev/null | grep -E ":100[0-9][0-9]" || echo "NO GAME PORT"
kill $GP 2>/dev/null
wineserver -k 2>/dev/null
cp $LOG/*.log /var/log/mtmjhl/ 2>/dev/null
echo "=== DONE $(date +%T) ==="
