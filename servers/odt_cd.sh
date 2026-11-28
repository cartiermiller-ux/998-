#!/bin/bash
set -u
export DISPLAY=:99
export WINEARCH=win32 WINEPREFIX=/opt/wineprefix32
LOG=/tmp/cd; rm -rf $LOG; mkdir -p $LOG
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/dev/null 2>&1 & sleep 1; fi
SYS="$WINEPREFIX/drive_c/windows/system32"
for f in odbc32 odbcint sqlsrv32 dbnetlib crypt32 bcrypt ncrypt secur32 sspicli schannel; do
  [ -f /opt/servers/win32dll/$f.dll ] && cp -f /opt/servers/win32dll/$f.dll "$SYS/$f.dll"
done
export WINEDLLOVERRIDES="mscoree,mshtml=;odbc32=n,odbcint=n,sqlsrv32=n,dbnetlib=n,crypt32=n,bcrypt=n,ncrypt=n,secur32=n,sspicli=n,schannel=n"
echo "=== registry DSN entries present? ==="
wine reg query 'HKLM\Software\ODBC\ODBC.INI' 2>&1 | head -10
echo "---"
wine reg query 'HKLM\Software\ODBC\ODBC.INI\172.29.0.10,1433' 2>&1 | head -12
echo ""
echo "=== TEST C: comma DSN ==="
cd /opt/servers
timeout 60 wine test_odbc.exe "DSN=172.29.0.10,1433;UID=sa;PWD=MtRoot2026Xz9!;" 2>&1 | grep -avE "fixme:|err:winediag" | head -30
echo ""
echo "=== TEST D: simple DSN (control) ==="
wine reg add 'HKLM\Software\ODBC\ODBC.INI\MTMJHL_N' /v Driver /d 'C:\windows\system32\sqlsrv32.dll' /f >/dev/null 2>&1
wine reg add 'HKLM\Software\ODBC\ODBC.INI\MTMJHL_N' /v Server /d '172.29.0.10,1433' /f >/dev/null 2>&1
wine reg add 'HKLM\Software\ODBC\ODBC.INI\MTMJHL_N' /v Database /d 'THTreasureDB' /f >/dev/null 2>&1
wine reg add 'HKLM\Software\ODBC\ODBC.INI\MTMJHL_N' /v UID /d 'sa' /f >/dev/null 2>&1
wine reg add 'HKLM\Software\ODBC\ODBC.INI\MTMJHL_N' /v 'PWD' /d 'MtRoot2026Xz9!' /f >/dev/null 2>&1
timeout 60 wine test_odbc.exe "DSN=MTMJHL_N;UID=sa;PWD=MtRoot2026Xz9!;" 2>&1 | grep -avE "fixme:|err:winediag" | head -30
echo ""
echo "=== imagemagick availability ==="
command -v convert || echo "no convert"
DEBIAN_FRONTEND=noninteractive apt-get install -y -qq imagemagick x11-utils 2>&1 | tail -3
command -v convert || echo "still no convert"
wineserver -k 2>/dev/null
