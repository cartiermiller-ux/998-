#!/bin/bash
set -u
export DISPLAY=:99
LOG=/tmp/gsn5; rm -rf $LOG; mkdir -p $LOG /var/log/mtmjhl
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >$LOG/xvfb.log 2>&1 & sleep 1; fi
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
R 'HKLM\Software\ODBC\ODBC.INI\MTMJHL' /v Driver /d 'C:\windows\system32\sqlsrv32.dll' /f
R 'HKLM\Software\ODBC\ODBC.INI\MTMJHL' /v Server /d '172.29.0.10,1433' /f
R 'HKLM\Software\ODBC\ODBC.INI\MTMJHL' /v Database /d 'THTreasureDB' /f
R 'HKLM\Software\ODBC\ODBC.INI\MTMJHL' /v UID /d 'sa' /f
R 'HKLM\Software\ODBC\ODBC.INI\MTMJHL' /v PWD /d 'MtRoot2026Xz9!' /f
wineserver -w 2>/dev/null

echo "=== control: tester with same overrides ==="
cd /opt/servers
WINEDEBUG=err+fixme timeout 60 wine test_odbc.exe "DSN=MTMJHL;UID=sa;PWD=MtRoot2026Xz9!;" 2>&1 | grep -avE "fixme:|err:winediag" | head -25

echo ""
echo "=== GameServer with +loaddll (crypto/odbc relevant) ==="
cd /opt/hp/Unicode
WINEDEBUG=+loaddll wine GameServer.exe /ServerID:470 >$LOG/game_ld.log 2>&1 &
GP=$!
sleep 25
echo "--- loaded module versions (native or builtin) ---"
grep -aE "build_module Loaded L.*(sqlsrv32|dbnetlib|schannel|secur32|crypt32|bcrypt|sspicli|odbc32|msdasql)\.dll" $LOG/game_ld.log | sed 's/.*Loaded L/L/' | sort -u | head -20
echo "--- relevant errors ---"
grep -aE "err:module|err:ole|err:secur32|err:schannel|SSL" $LOG/game_ld.log | tail -10
echo "--- ss ---"
ss -lnt 2>/dev/null | grep -E ":100[0-9][0-9]" || echo "NO GAME PORT"
kill $GP 2>/dev/null
wineserver -k 2>/dev/null
cp $LOG/*.log /var/log/mtmjhl/ 2>/dev/null
echo "=== DONE $(date +%T) ==="
