#!/bin/bash
set -u
export DISPLAY=:99
LOG=/tmp/ado2; rm -rf $LOG; mkdir -p $LOG
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >$LOG/xvfb.log 2>&1 & sleep 1; fi
export WINEARCH=win32 WINEPREFIX=/opt/wineprefix32
SYS="$WINEPREFIX/drive_c/windows/system32"
for f in odbc32 odbcint sqlsrv32 dbnetlib crypt32 bcrypt ncrypt secur32 sspicli schannel; do
  [ -f /opt/servers/win32dll/$f.dll ] && cp -f /opt/servers/win32dll/$f.dll "$SYS/$f.dll"
done
export WINEDLLOVERRIDES="mscoree,mshtml=;odbc32=n,odbcint=n,sqlsrv32=n,dbnetlib=n,schannel=n;msado15=n,oledb32=n,oledb32r=n,msdaps=n,msdatl3=n,msdaosp=n,sqloledb=n,msdasql=n,msdart=n"
R() { wine reg add "$@" >/dev/null 2>&1; }
R 'HKLM\Software\ODBC\ODBCINST.INI\ODBC Drivers' /v 'SQL Server' /d 'Installed' /f
R 'HKLM\Software\ODBC\ODBCINST.INI\SQL Server' /v Driver /d 'C:\windows\system32\sqlsrv32.dll' /f
R 'HKLM\Software\ODBC\ODBCINST.INI\SQL Server' /v Setup /d 'C:\windows\system32\sqlsrv32.dll' /f
R 'HKLM\Software\ODBC\ODBC.INI\ODBC Data Sources' /v 'MTMJHL' /d 'SQL Server' /f
R 'HKLM\Software\ODBC\ODBC.INI\MTMJHL' /v Driver /d 'C:\windows\system32\sqlsrv32.dll' /f
R 'HKLM\Software\ODBC\ODBC.INI\MTMJHL' /v Server /d '172.29.0.10,1433' /f
R 'HKLM\Software\ODBC\ODBC.INI\MTMJHL' /v Database /d 'THTreasureDB' /f
R 'HKLM\Software\ODBC\ODBC.INI\MTMJHL' /v UID /d 'sa' /f
R 'HKLM\Software\ODBC\ODBC.INI\MTMJHL' /v PWD /d 'MtRoot2026Xz9!' /f
wineserver -k 2>/dev/null; sleep 1
cd /opt/servers
echo "=== ADO with +ole trace ==="
WINEDEBUG=+ole timeout 90 wine test_ado.exe "Provider=MSDASQL.1;DSN=MTMJHL;UID=sa;PWD=MtRoot2026Xz9!;" >$LOG/ado_ole.log 2>&1
echo "rc=$?"
grep -aE "SysAllocStringLen|Open\(\)|ADO CONNECT|HRESULT" $LOG/ado_ole.log | sed 's/.*SysAllocStringLen/SysAllocStringLen/' | tail -40
echo ""
echo "=== also direct odbc tester in same session ==="
timeout 60 wine test_odbc.exe "DSN=MTMJHL;UID=sa;PWD=MtRoot2026Xz9!;" 2>&1 | grep -aE "CONNECTED|CONNECT FAILED|DIAG|COUNT" | head -5
wineserver -k 2>/dev/null
cp $LOG/ado_ole.log /var/log/mtmjhl/ 2>/dev/null
echo "=== DONE $(date +%T) ==="
