#!/bin/bash
set -u
export DISPLAY=:99
LOG=/tmp/gsn2; rm -rf $LOG; mkdir -p $LOG /var/log/mtmjhl
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >$LOG/xvfb.log 2>&1 & sleep 1; fi
# tools for screenshot
if ! command -v xwd >/dev/null || ! command -v convert >/dev/null; then
  DEBIAN_FRONTEND=noninteractive apt-get update -qq >/dev/null 2>&1
  DEBIAN_FRONTEND=noninteractive apt-get install -y -qq x11-utils imagemagick >/dev/null 2>&1
fi

export WINEARCH=win32 WINEPREFIX=/opt/wineprefix32
SYS="$WINEPREFIX/drive_c/windows/system32"
for f in odbc32 odbcint sqlsrv32 dbnetlib crypt32 bcrypt ncrypt secur32 sspicli schannel; do
  [ -f /opt/servers/win32dll/$f.dll ] && cp -f /opt/servers/win32dll/$f.dll "$SYS/$f.dll"
done
export WINEDLLOVERRIDES="mscoree,mshtml=;odbc32=n,odbcint=n,sqlsrv32=n,dbnetlib=n,crypt32=n,bcrypt=n,ncrypt=n,secur32=n,sspicli=n,schannel=n;msado15=n,oledb32=n,oledb32r=n,msdaps=n,msdatl3=n,msdaosp=n,sqloledb=n,msdasql=n,msdart=n"
R() { wine reg add "$@" >/dev/null 2>&1; }
R 'HKLM\Software\ODBC\ODBCINST.INI\ODBC Drivers' /v 'SQL Server' /d 'Installed' /f
R 'HKLM\Software\ODBC\ODBCINST.INI\SQL Server' /v Driver /d 'C:\windows\system32\sqlsrv32.dll' /f
R 'HKLM\Software\ODBC\ODBCINST.INI\SQL Server' /v Setup /d 'C:\windows\system32\sqlsrv32.dll' /f
R 'HKLM\Software\ODBC\ODBCINST.INI\SQL Server' /v UsageCount /t REG_DWORD /d 1 /f
R 'HKLM\Software\ODBC\ODBC.INI\ODBC Data Sources' /v '172.29.0.10,1433' /d 'SQL Server' /f
R 'HKLM\Software\ODBC\ODBC.INI\172.29.0.10,1433' /v Driver /d 'C:\windows\system32\sqlsrv32.dll' /f
R 'HKLM\Software\ODBC\ODBC.INI\172.29.0.10,1433' /v Server /d '172.29.0.10,1433' /f
R 'HKLM\Software\ODBC\ODBC.INI\172.29.0.10,1433' /v Database /d 'THTreasureDB' /f
R 'HKLM\Software\ODBC\ODBC.INI\172.29.0.10,1433' /v UID /d 'sa' /f
R 'HKLM\Software\ODBC\ODBC.INI\172.29.0.10,1433' /v 'PWD' /d 'MtRoot2026Xz9!' /f
wineserver -w 2>/dev/null

cd /opt/hp/Unicode || exit 9
echo "=== start GameServer $(date +%T) ==="
WINEDEBUG=+loaddll,+ole err+all wine GameServer.exe /ServerID:470 >$LOG/game.log 2>&1 &
GP=$!
sleep 25
echo "=== windows tree ==="
xwininfo -root -tree 2>/dev/null | head -40
echo "=== screenshot ==="
xwd -root -silent -out /tmp/root.xwd 2>/dev/null && convert /tmp/root.xwd /var/log/mtmjhl/gs_native2.png 2>/dev/null && echo saved || echo "screenshot failed"
echo "=== dll loads of interest ==="
grep -aE "Loaded L.*(msdasql|msado15|odbc32|sqlsrv32|dbnetlib|msdaps|oledb32|sqloledb)\.dll" $LOG/game.log | sed 's/.*Loaded/Loaded/' | sort -u | head -20
echo "=== last ole errors ==="
grep -aE "err:ole|err:odbc|err:module|not registered|0x8004" $LOG/game.log | tail -15
echo "=== game.log tail ==="
grep -avE "fixme:|trace:loaddll" $LOG/game.log | tail -15
echo "=== ss ==="
ss -lnt 2>/dev/null | grep -E ":100[0-9][0-9]" || echo "NO GAME PORT"
kill $GP 2>/dev/null
wineserver -k 2>/dev/null
cp $LOG/game.log /var/log/mtmjhl/ 2>/dev/null
echo "=== DONE $(date +%T) ==="
