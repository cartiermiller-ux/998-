#!/bin/bash
# GS diag 7: FULL NATIVE Windows ODBC stack (Win11 odbc32 + sqlsrv32 + dbnetlib, native MDAC OLE DB/MSDASQL)
set -u
export DISPLAY=:99
export WINEARCH=win32
export WINEPREFIX=/opt/servers/wineprefix32
LOG=/tmp/gsd7; rm -rf "$LOG"; mkdir -p "$LOG"
SYSWOW="$WINEPREFIX/drive_c/windows/system32"
OVER="mscoree,mshtml=;msado15=n,oledb32=n,oledb32r=n,msdaps=n,msdatl3=n,msdaosp=n,sqloledb=n,msdasql=n,msdart=n;odbc32=n,odbcint=n,sqlsrv32=n,dbnetlib=n"
export WINEDLLOVERRIDES="$OVER"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 & sleep 1; fi
echo "=== copy native Win ODBC dlls $(date +%T) ==="
ls -la /opt/servers/win32dll/
for f in sqlsrv32.dll odbc32.dll odbcint.dll dbnetlib.dll; do
  [ -f "/opt/servers/win32dll/$f" ] && cp -f "/opt/servers/win32dll/$f" "$SYSWOW/$f" && echo "copied $f"
done
echo "=== install x11 tools ==="
apt-get update -qq >/dev/null 2>&1
apt-get install -y -qq x11-utils x11-apps imagemagick >/dev/null 2>&1
REG='C:\windows\system32\reg.exe'
echo "=== registry ODBC drivers + DSN $(date +%T) ==="
wine "$REG" add 'HKLM\Software\ODBC\ODBCINST.INI\ODBC Drivers' /v 'SQL Server' /t REG_SZ /d 'Installed' /f 2>&1 | tail -1
wine "$REG" add 'HKLM\Software\ODBC\ODBCINST.INI\SQL Server' /v Driver /t REG_SZ /d 'C:\windows\system32\sqlsrv32.dll' /f 2>&1 | tail -1
wine "$REG" add 'HKLM\Software\ODBC\ODBCINST.INI\SQL Server' /v Setup /t REG_SZ /d 'C:\windows\system32\sqlsrv32.dll' /f 2>&1 | tail -1
wine "$REG" add 'HKLM\Software\ODBC\ODBCINST.INI\SQL Server' /v UsageCount /t REG_DWORD /d 1 /f 2>&1 | tail -1
wine "$REG" add 'HKLM\Software\ODBC\ODBC.INI\ODBC Data Sources' /v '172.29.0.10,1433' /t REG_SZ /d 'SQL Server' /f 2>&1 | tail -1
wine "$REG" add 'HKLM\Software\ODBC\ODBC.INI\172.29.0.10,1433' /v Driver /t REG_SZ /d 'C:\windows\system32\sqlsrv32.dll' /f 2>&1 | tail -1
wine "$REG" add 'HKLM\Software\ODBC\ODBC.INI\172.29.0.10,1433' /v Server /t REG_SZ /d '172.29.0.10,1433' /f 2>&1 | tail -1
wine "$REG" add 'HKLM\Software\ODBC\ODBC.INI\172.29.0.10,1433' /v Database /t REG_SZ /d 'THPlatformDB' /f 2>&1 | tail -1
wine "$REG" add 'HKLM\Software\ODBC\ODBC.INI\172.29.0.10,1433' /v UID /t REG_SZ /d 'sa' /f 2>&1 | tail -1
wine "$REG" add 'HKLM\Software\ODBC\ODBC.INI\172.29.0.10,1433' /v PWD /t REG_SZ /d 'MtRoot2026Xz9!' /f 2>&1 | tail -1
wine "$REG" add 'HKLM\Software\ODBC\ODBC.INI\172.29.0.10,1433' /v Trusted_Connection /t REG_SZ /d 'No' /f 2>&1 | tail -1
wineserver -w 2>/dev/null
echo "=== verify DSN ==="
wine "$REG" query 'HKLM\Software\ODBC\ODBC.INI\172.29.0.10,1433' 2>&1 | head -12
wineserver -k 2>/dev/null; sleep 1
echo "=== run GameServer $(date +%T) ==="
cd /opt/hp/Unicode || exit 9
WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >"$LOG/game.log" 2>&1 &
sleep 22
echo "=== ss ==="
ss -lnt | grep -E ":100[0-9][0-9]" && echo "*** 10066 LISTENING ***" || echo "no game port"
echo "=== ps ==="
ps aux | grep -i "GameServer.exe" | grep -v grep | awk '{printf "pid=%s rss=%s\n",$2,$6}'
echo "=== screenshot ==="
xwd -root -silent -out /tmp/root.xwd 2>/dev/null && convert /tmp/root.xwd /var/log/mtmjhl/gs_screen7.png 2>/dev/null && echo saved
echo "=== errors (module/odbc/ole/db) ==="
grep -aE "err:(module|odbc|ole|oledb)|Call failed|SQL Server|TLS|SSL|unsupported" "$LOG/game.log" | grep -vE "vulkan|ntoskrnl|winebth" | tail -25
echo "=== all err tail ==="
grep -a "err:" "$LOG/game.log" | grep -vE "vulkan|ntoskrnl|setupapi|winebth" | tail -12
cp "$LOG"/*.log /var/log/mtmjhl/ 2>/dev/null
wineserver -k 2>/dev/null
echo "=== GSDIAG7_DONE $(date +%T) ==="
