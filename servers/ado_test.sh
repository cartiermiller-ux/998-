#!/bin/bash
set -u
export DISPLAY=:99
LOG=/tmp/ado; rm -rf $LOG; mkdir -p $LOG /var/log/mtmjhl
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >$LOG/xvfb.log 2>&1 & sleep 1; fi
if ! command -v i686-w64-mingw32-gcc >/dev/null 2>&1; then
  DEBIAN_FRONTEND=noninteractive apt-get update -qq >/dev/null 2>&1
  DEBIAN_FRONTEND=noninteractive apt-get install -y -qq gcc-mingw-w64-i686 >/dev/null 2>&1
fi
cd /opt/servers
i686-w64-mingw32-gcc -O1 -municode -o test_ado.exe test_ado.c -lole32 -loleaut32 -luuid 2>&1 | head -8
ls -l test_ado.exe || { echo "BUILD FAILED"; exit 1; }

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
R 'HKLM\Software\ODBC\ODBCINST.INI\SQL Server' /v UsageCount /t REG_DWORD /d 1 /f
R 'HKLM\Software\ODBC\ODBC.INI\ODBC Data Sources' /v 'MTMJHL' /d 'SQL Server' /f
R 'HKLM\Software\ODBC\ODBC.INI\MTMJHL' /v Driver /d 'C:\windows\system32\sqlsrv32.dll' /f
R 'HKLM\Software\ODBC\ODBC.INI\MTMJHL' /v Server /d '172.29.0.10,1433' /f
R 'HKLM\Software\ODBC\ODBC.INI\MTMJHL' /v Database /d 'THTreasureDB' /f
R 'HKLM\Software\ODBC\ODBC.INI\MTMJHL' /v UID /d 'sa' /f
R 'HKLM\Software\ODBC\ODBC.INI\MTMJHL' /v PWD /d 'MtRoot2026Xz9!' /f
wineserver -k 2>/dev/null; sleep 1

echo "=== T1: ADO + exact GameServer connstr style (patched) ==="
WINEDEBUG=-all timeout 60 wine test_ado.exe "Provider=MSDASQL.1; Password=MtRoot2026Xz9!;Persist Security Info=True;User ID=sa;Initial Catalog=THPlatformDB;DSN=MTMJHL;        " 2>&1 | grep -avE "fixme:|err:winediag" | head -14
wineserver -k 2>/dev/null; sleep 1
echo ""
echo "=== T2: ADO + simple connstr ==="
WINEDEBUG=-all timeout 60 wine test_ado.exe "Provider=MSDASQL.1;DSN=MTMJHL;UID=sa;PWD=MtRoot2026Xz9!;" 2>&1 | grep -avE "fixme:|err:winediag" | head -14
wineserver -k 2>/dev/null; sleep 1
echo ""
echo "=== T3: ADO + DSN-less driver connstr ==="
WINEDEBUG=-all timeout 60 wine test_ado.exe "Provider=MSDASQL.1;Driver={SQL Server};Server=172.29.0.10,1433;Database=THTreasureDB;UID=sa;PWD=MtRoot2026Xz9!;" 2>&1 | grep -avE "fixme:|err:winediag" | head -14
wineserver -k 2>/dev/null
echo "=== ADO_TEST_DONE $(date +%T) ==="
