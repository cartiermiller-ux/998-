#!/bin/bash
set -u
export DISPLAY=:99
export WINEARCH=win32
export WINEPREFIX=/opt/wineprefix32
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/dev/null 2>&1 & sleep 1; fi
cd /opt/servers
LOG=/tmp/odt; rm -rf $LOG; mkdir -p $LOG

echo "########## install i386 unixODBC/FreeTDS ##########"
if [ ! -f /usr/lib/i386-linux-gnu/odbc/libtdsodbc.so ]; then
  dpkg --add-architecture i386
  apt-get update -qq
  DEBIAN_FRONTEND=noninteractive apt-get install -y -qq unixodbc unixodbc:i386 tdsodbc:i386 libodbc2:i386 2>&1 | tail -3
fi
ls -l /usr/lib/i386-linux-gnu/odbc/libtdsodbc.so /usr/lib/x86_64-linux-gnu/odbc/libtdsodbc.so 2>/dev/null

cat > /etc/odbcinst.ini <<'EOF'
[FreeTDS]
Description=FreeTDS i386
Driver=/usr/lib/i386-linux-gnu/odbc/libtdsodbc.so
Setup=/usr/lib/i386-linux-gnu/odbc/libtdsodbc.so
Threading=2
EOF
cat > /etc/odbc.ini <<'EOF'
[MTMJHL]
Driver=FreeTDS
Server=172.29.0.10
Port=1433
TDS_Version=7.4
Database=THPlatformDB
ClientCharset=UTF-8
EOF
export ODBCINI=/etc/odbc.ini
export ODBCSYSINI=/etc

echo ""
echo "########## TEST A: builtin odbc32 + FreeTDS i386 ##########"
WINEDLLOVERRIDES="odbc32=b,odbc32.dll=b" timeout 90 wine test_odbc.exe "DSN=MTMJHL;UID=sa;PWD=MtRoot2026Xz9!;" > $LOG/A.log 2>&1
echo "rc=$?"
grep -avE "fixme:|err:winediag|setupapi" $LOG/A.log | head -60

echo ""
echo "########## TEST B: native Win11 stack ##########"
cp -f /opt/servers/win32dll/sqlsrv32.dll /opt/servers/win32dll/odbc32.dll /opt/servers/win32dll/odbcint.dll /opt/servers/win32dll/dbnetlib.dll "$WINEPREFIX/drive_c/windows/system32/" 2>/dev/null
for f in crypt32 bcrypt ncrypt secur32 sspicli schannel; do
  cp -f /opt/servers/win32dll/$f.dll "$WINEPREFIX/drive_c/windows/system32/" 2>/dev/null
done
export WINEDLLOVERRIDES="mscoree,mshtml=;odbc32=n,odbcint=n,sqlsrv32=n,dbnetlib=n,schannel=n,secur32=n,crypt32=n,bcrypt=n,ncrypt=n,sspicli=n"
wine reg add 'HKLM\Software\ODBC\ODBCINST.INI\ODBC Drivers' /v 'SQL Server' /d 'Installed' /f >/dev/null 2>&1
wine reg add 'HKLM\Software\ODBC\ODBCINST.INI\SQL Server' /v Driver /d 'C:\windows\system32\sqlsrv32.dll' /f >/dev/null 2>&1
wine reg add 'HKLM\Software\ODBC\ODBCINST.INI\SQL Server' /v Setup /d 'C:\windows\system32\sqlsrv32.dll' /f >/dev/null 2>&1
wine reg add 'HKLM\Software\ODBC\ODBCINST.INI\SQL Server' /v UsageCount /t REG_DWORD /d 1 /f >/dev/null 2>&1
wine reg add 'HKLM\Software\ODBC\ODBC.INI\ODBC Data Sources' /v MTMJHL_N '/d' 'SQL Server' /f >/dev/null 2>&1
wine reg add 'HKLM\Software\ODBC\ODBC.INI\MTMJHL_N' /v Driver /d 'C:\windows\system32\sqlsrv32.dll' /f >/dev/null 2>&1
wine reg add 'HKLM\Software\ODBC\ODBC.INI\MTMJHL_N' /v Server /d '172.29.0.10,1433' /f >/dev/null 2>&1
wine reg add 'HKLM\Software\ODBC\ODBC.INI\MTMJHL_N' /v Database /d 'THPlatformDB' /f >/dev/null 2>&1
wine reg add 'HKLM\Software\ODBC\ODBC.INI\MTMJHL_N' /v UID /d 'sa' /f >/dev/null 2>&1
wine reg add 'HKLM\Software\ODBC\ODBC.INI\MTMJHL_N' /v 'PWD' /d 'MtRoot2026Xz9!' /f >/dev/null 2>&1
wineserver -w 2>/dev/null
unset ODBCINI ODBCSYSINI
WINEDEBUG=err+module timeout 90 wine test_odbc.exe "DSN=MTMJHL_N;UID=sa;PWD=MtRoot2026Xz9!;" > $LOG/B.log 2>&1
echo "rc=$?"
grep -avE "fixme:|err:winediag|setupapi" $LOG/B.log | head -60

echo ""
echo "########## restore: remove native ODBC files ##########"
rm -f "$WINEPREFIX/drive_c/windows/system32/odbc32.dll" "$WINEPREFIX/drive_c/windows/system32/odbcint.dll" "$WINEPREFIX/drive_c/windows/system32/sqlsrv32.dll" 2>/dev/null
wineserver -k 2>/dev/null
cp $LOG/*.log /var/log/mtmjhl/ 2>/dev/null
echo "=== ODT_RUN_DONE $(date +%T) ==="
