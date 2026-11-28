#!/bin/bash
set -u
export DISPLAY=:99
LOG=/tmp/gsstr; rm -rf $LOG; mkdir -p $LOG
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >$LOG/xvfb.log 2>&1 & sleep 1; fi
if ! command -v strace >/dev/null 2>&1; then
  DEBIAN_FRONTEND=noninteractive apt-get update -qq >/dev/null 2>&1
  DEBIAN_FRONTEND=noninteractive apt-get install -y -qq strace >/dev/null 2>&1
fi
export WINEARCH=win32 WINEPREFIX=/opt/wineprefix32
SYS="$WINEPREFIX/drive_c/windows/system32"
for f in odbc32 odbcint sqlsrv32 dbnetlib crypt32 bcrypt ncrypt secur32 sspicli schannel; do
  [ -f /opt/servers/win32dll/$f.dll ] && cp -f /opt/servers/win32dll/$f.dll "$SYS/$f.dll"
done
export WINEDLLOVERRIDES="mscoree,mshtml=;odbc32=n,odbcint=n,sqlsrv32=n,dbnetlib=n,schannel=n;msado15=n,oledb32=n,oledb32r=n,msdaps=n,msdatl3=n,msdaosp=n,sqloledb=n,msdasql=n,msdart=n"
wineserver -k 2>/dev/null; sleep 1
cd /opt/hp/Unicode || exit 9
echo "=== start GameServer under strace $(date +%T) ==="
WINEDEBUG=err+fixme strace -f -tt -e trace=network -o $LOG/strace.log wine GameServer.exe /ServerID:470 >$LOG/game.log 2>&1 &
sleep 25
echo "=== connect() calls to 1433 / 6379 / 172.29 ==="
grep -aE "connect\(" $LOG/strace.log | grep -aE "172\.29|:6379|:1433" | head -30
echo ""
echo "=== all connect errors ==="
grep -aE "connect\(" $LOG/strace.log | grep -avE "= 0" | head -20
echo ""
echo "=== summary of connect targets ==="
grep -aoE "sin_port=htons\([0-9]+\), sin_addr=inet_addr\(\"[0-9.]+\"\)" $LOG/strace.log | sort | uniq -c | head -20
pkill -f "wine GameServer" 2>/dev/null
wineserver -k 2>/dev/null
cp $LOG/strace.log $LOG/game.log /var/log/mtmjhl/ 2>/dev/null
echo "=== DONE $(date +%T) ==="
