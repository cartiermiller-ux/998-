#!/bin/bash
set -u
export DISPLAY=:99
export WINEDEBUG=${WINEDEBUG:--all}
LOG=/tmp/gsn; rm -rf $LOG; mkdir -p $LOG /var/log/mtmjhl
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >$LOG/xvfb.log 2>&1 & sleep 1; fi

# ---------- 1) start Go services (win64 prefix) ----------
export WINEARCH=win64 WINEPREFIX=/opt/wineprefix
cd /opt/hp/login || exit 9
wine server_centre.exe >$LOG/centre.log 2>&1 &
sleep 3
wine server_login.exe >$LOG/login.log 2>&1 &
sleep 2
wine server_hall.exe -1 >$LOG/hall.log 2>&1 &
sleep 6

# ---------- 2) prepare win32 prefix: native ODBC + crypto stack ----------
export WINEARCH=win32 WINEPREFIX=/opt/wineprefix32
SYS="$WINEPREFIX/drive_c/windows/system32"
for f in odbc32 odbcint sqlsrv32 dbnetlib crypt32 bcrypt ncrypt secur32 sspicli schannel; do
  [ -f /opt/servers/win32dll/$f.dll ] && cp -f /opt/servers/win32dll/$f.dll "$SYS/$f.dll"
done
export WINEDLLOVERRIDES="mscoree,mshtml=;odbc32=n,odbcint=n,sqlsrv32=n,dbnetlib=n,crypt32=n,bcrypt=n,ncrypt=n,secur32=n,sspicli=n,schannel=n;msado15=n,oledb32=n,oledb32r=n,msdaps=n,msdatl3=n,msdaosp=n,sqloledb=n,msdasql=n,msdart=n"

# registry: ODBC driver + DSN named exactly "172.29.0.10,1433" (matches KernelEngine conn string Data Source)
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
R 'HKLM\Software\ODBC\ODBC.INI\172.29.0.10,1433' /v Trusted_Connection /d 'No' /f
wineserver -w 2>/dev/null

# ---------- 3) launch GameServer /ServerID:470 ----------
echo "=== start GameServer $(date +%T) ==="
cd /opt/hp/Unicode || exit 9
WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >$LOG/game.log 2>&1 &
GP=$!
sleep 30

echo "=== ss -lnt (game ports) ==="
ss -lnt 2>/dev/null | grep -E ":100[0-9][0-9]" || echo "NO GAME PORT"
echo "=== all listening ==="
ss -lnt 2>/dev/null | awk 'NR>1{print $4}' | sort | head -20
echo "=== processes ==="
ps aux | grep -iE "GameServer|server_" | grep -v grep | awk '{printf "pid=%-6s rss=%-8s pcpu=%-5s %s\n",$2,$6,$3,substr($0,index($0,$11),70)}'
echo "=== screenshot ==="
xwd -root -silent -out /tmp/root.xwd 2>/dev/null && convert /tmp/root.xwd /var/log/mtmjhl/gs_native.png 2>/dev/null && echo "screenshot saved"
echo "=== game.log (non-fixme) ==="
grep -avE "fixme:|err:winediag|setupapi|ntoskrnl|winebth" $LOG/game.log | tail -30
echo "=== centre: game server registration ==="
grep -aE "游戏服|GameServer" $LOG/centre.log | tail -10
echo "=== DB connections from this container ==="
ss -tnp 2>/dev/null | grep ":1433" | head -6

cp $LOG/*.log /var/log/mtmjhl/ 2>/dev/null
echo "=== cleaning up ==="
kill $GP 2>/dev/null
WINEPREFIX=/opt/wineprefix WINEARCH=win64 wineserver -k 2>/dev/null
WINEPREFIX=/opt/wineprefix32 WINEARCH=win32 wineserver -k 2>/dev/null
echo "=== GS_NATIVE_DONE $(date +%T) ==="
