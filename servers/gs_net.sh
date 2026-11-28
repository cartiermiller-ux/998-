#!/bin/bash
set -u
export DISPLAY=:99
LOG=/tmp/gsnet; rm -rf $LOG; mkdir -p $LOG
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >$LOG/xvfb.log 2>&1 & sleep 1; fi
export WINEARCH=win32 WINEPREFIX=/opt/wineprefix32
SYS="$WINEPREFIX/drive_c/windows/system32"
for f in odbc32 odbcint sqlsrv32 dbnetlib crypt32 bcrypt ncrypt secur32 sspicli schannel; do
  [ -f /opt/servers/win32dll/$f.dll ] && cp -f /opt/servers/win32dll/$f.dll "$SYS/$f.dll"
done
export WINEDLLOVERRIDES="mscoree,mshtml=;odbc32=n,odbcint=n,sqlsrv32=n,dbnetlib=n,schannel=n;msado15=n,oledb32=n,oledb32r=n,msdaps=n,msdatl3=n,msdaosp=n,sqloledb=n,msdasql=n,msdart=n"
wineserver -k 2>/dev/null; sleep 1
cd /opt/hp/Unicode || exit 9
echo "=== start GameServer $(date +%T) ==="
WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >$LOG/game.log 2>&1 &
GP=$!
for i in $(seq 1 12); do
  sleep 1
  echo "--- t=${i}s ---"
  ss -tnp 2>/dev/null | grep -E ":6379|:1433" | sed -E 's/ +/ /g' | cut -c1-160
  kill -0 $GP 2>/dev/null || { echo "PROCESS EXITED at t=${i}s"; break; }
done
kill $GP 2>/dev/null
wineserver -k 2>/dev/null
cp $LOG/game.log /var/log/mtmjhl/ 2>/dev/null
echo "=== done ==="
