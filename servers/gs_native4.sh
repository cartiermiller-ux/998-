#!/bin/bash
set -u
export DISPLAY=:99
LOG=/tmp/gsn4; rm -rf $LOG; mkdir -p $LOG /var/log/mtmjhl
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >$LOG/xvfb.log 2>&1 & sleep 1; fi
# x11 tools for screenshot (repo update needed)
if ! command -v convert >/dev/null 2>&1; then
  DEBIAN_FRONTEND=noninteractive apt-get update -qq >/dev/null 2>&1
  DEBIAN_FRONTEND=noninteractive apt-get install -y -qq x11-apps imagemagick >/dev/null 2>&1
fi

# ---- Go services (win64) ----
export WINEARCH=win64 WINEPREFIX=/opt/wineprefix
cd /opt/hp/login || exit 9
wine server_centre.exe >$LOG/centre.log 2>&1 &
sleep 3
wine server_login.exe >$LOG/login.log 2>&1 &
sleep 2
wine server_hall.exe -1 >$LOG/hall.log 2>&1 &
sleep 5

# ---- win32 prefix native ODBC stack + DSN MTMJHL ----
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
R 'HKLM\Software\ODBC\ODBC.INI\ODBC Data Sources' /v 'MTMJHL' /d 'SQL Server' /f
for kv in "Driver=C:\\windows\\system32\\sqlsrv32.dll" "Server=172.29.0.10,1433" "Database=THTreasureDB" "UID=sa" "PWD=MtRoot2026Xz9!" "Trusted_Connection=No"; do
  k="${kv%%=*}"; v="${kv#*=}"
  R 'HKLM\Software\ODBC\ODBC.INI\MTMJHL' /v "$k" /d "$v" /f
done
wineserver -w 2>/dev/null

cd /opt/hp/Unicode || exit 9
echo "=== start GameServer $(date +%T) ==="
WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >$LOG/game.log 2>&1 &
GP=$!
sleep 30
echo "=== ss game ports ==="
ss -lnt 2>/dev/null | grep -E ":100[0-9][0-9]" || echo "NO GAME PORT"
echo "=== windows ==="
xwininfo -root -tree 2>/dev/null | grep -E "GameServer|游戏服务器" | head -5
echo "=== screenshot ==="
(xwd -root -silent -out /tmp/root.xwd 2>/dev/null && convert /tmp/root.xwd /var/log/mtmjhl/gs_native4.png 2>/dev/null && echo saved) || echo "screenshot failed"
echo "=== game log (no fixme) ==="
grep -avE "fixme:|err:winediag|setupapi|ntoskrnl|winebth" $LOG/game.log | tail -20
echo "=== centre: game registrations ==="
grep -aE "游戏服|注册" $LOG/centre.log | tail -8
echo "=== db connections ==="
ss -tnp 2>/dev/null | grep ":1433" | head -6
cp $LOG/*.log /var/log/mtmjhl/ 2>/dev/null
kill $GP 2>/dev/null
WINEPREFIX=/opt/wineprefix WINEARCH=win64 wineserver -k 2>/dev/null
WINEPREFIX=/opt/wineprefix32 WINEARCH=win32 wineserver -k 2>/dev/null
echo "=== DONE $(date +%T) ==="
