#!/bin/bash
set -u
export DISPLAY=:99
LOG=/tmp/gsn6; rm -rf $LOG; mkdir -p $LOG /var/log/mtmjhl
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >$LOG/xvfb.log 2>&1 & sleep 1; fi
export WINEARCH=win32 WINEPREFIX=/opt/wineprefix32
SYS="$WINEPREFIX/drive_c/windows/system32"
for f in odbc32 odbcint sqlsrv32 dbnetlib crypt32 bcrypt ncrypt secur32 sspicli schannel; do
  [ -f /opt/servers/win32dll/$f.dll ] && cp -f /opt/servers/win32dll/$f.dll "$SYS/$f.dll"
done
export WINEDLLOVERRIDES="mscoree,mshtml=;odbc32=n,odbcint=n,sqlsrv32=n,dbnetlib=n,crypt32=n,bcrypt=n,ncrypt=n,secur32=n,sspicli=n,schannel=n;msado15=n,oledb32=n,oledb32r=n,msdaps=n,msdatl3=n,msdaosp=n,sqloledb=n,msdasql=n,msdart=n"
echo "WINEDLLOVERRIDES=$WINEDLLOVERRIDES"
wineserver -k 2>/dev/null; sleep 1

echo "=== A) tester with +loaddll ==="
cd /opt/servers
WINEDEBUG=+loaddll timeout 60 wine test_odbc.exe "DSN=MTMJHL;UID=sa;PWD=MtRoot2026Xz9!;" >$LOG/tester.log 2>&1
echo "rc=$?"
grep -aE "CONNECTED OK|CONNECT FAILED|DIAG" $LOG/tester.log | head -5
echo "--- tester module load style ---"
for m in secur32 bcrypt schannel crypt32 sspicli sqlsrv32 dbnetlib odbc32; do
  line=$(grep -aiE "Loaded L.*\\\\${m}\.dll" $LOG/tester.log | head -1)
  echo "  $m -> $(echo "$line" | sed 's/.*: //' | head -c 60)"
done

echo ""
echo "=== B) GameServer with +loaddll ==="
cd /opt/hp/Unicode
WINEDEBUG=+loaddll wine GameServer.exe /ServerID:470 >$LOG/game.log 2>&1 &
GP=$!
sleep 25
echo "--- GameServer module load style ---"
for m in secur32 bcrypt schannel crypt32 sspicli sqlsrv32 dbnetlib odbc32 msdasql; do
  line=$(grep -aiE "Loaded L.*\\\\${m}\.dll" $LOG/game.log | head -1)
  echo "  $m -> $(echo "$line" | sed 's/.*: //' | head -c 60)"
done
echo "--- SSL/security errors ---"
grep -aiE "ssl|security error|SECCreateCredentials|err:secur32|err:schannel" $LOG/game.log | tail -8
echo "--- ss ---"
ss -lnt 2>/dev/null | grep -E ":100[0-9][0-9]" || echo "NO GAME PORT"
kill $GP 2>/dev/null
wineserver -k 2>/dev/null
cp $LOG/*.log /var/log/mtmjhl/ 2>/dev/null
echo "=== DONE $(date +%T) ==="
