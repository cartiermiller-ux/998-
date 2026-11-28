#!/bin/bash
# Build minimal ODBC tester with mingw and run it under Wine (both builtin-FreeTDS and native stacks)
set -u
export DISPLAY=:99
export WINEARCH=win32
export WINEPREFIX=/opt/servers/wineprefix32
LOG=/tmp/odt; rm -rf "$LOG"; mkdir -p "$LOG"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 & sleep 1; fi
echo "=== install mingw + tools $(date +%T) ==="
apt-get update -qq >/dev/null 2>&1
apt-get install -y -qq gcc-mingw-w64-i686 unixodbc:i386 tdsodbc:i386 libodbc2:i386 >"$LOG/apt.log" 2>&1
echo "apt rc=$? mingw: $(command -v i686-w64-mingw32-gcc)"
echo "=== compile test_odbc.exe ==="
cd /opt/servers
i686-w64-mingw32-gcc -O1 -o /opt/servers/test_odbc.exe /opt/servers/test_odbc.c 2>"$LOG/build.log"
echo "build rc=$?"
tail -5 "$LOG/build.log"
ls -la /opt/servers/test_odbc.exe
echo
echo "=== FreeTDS i386 DSN setup ==="
TDS32=/usr/lib/i386-linux-gnu/odbc/libtdsodbc.so
cat > /etc/odbcinst.ini <<EOF
[FreeTDS]
Description=FreeTDS 32-bit
Driver=$TDS32
EOF
cat > /etc/odbc.ini <<EOF
[172.29.0.10,1433]
Driver=FreeTDS
Server=172.29.0.10
Port=1433
TDS_Version=7.4
ClientCharset=UTF-8
Database=THPlatformDB
EOF
export ODBCINI=/etc/odbc.ini ODBCSYSINI=/etc
echo
echo "=== TEST A: builtin odbc32 + FreeTDS DSN ==="
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15=n,msdaps=n,msdatl3=n,msdaosp=n,sqloledb=n,msdasql=n,msdart=n;odbc32=b"
WINEDEBUG=err+fixme wine /opt/servers/test_odbc.exe 'DSN=172.29.0.10,1433;UID=sa;PWD=MtRoot2026Xz9!;' 2>"$LOG/A.err" | tee "$LOG/A.out"
echo "--- stderr A (odbc/err lines) ---"; grep -aE "err:" "$LOG/A.err" | grep -vE "vulkan|ntoskrnl|winebth" | tail -10
wineserver -k 2>/dev/null; sleep 1

echo
echo "=== TEST B: native Win11 odbc32 + sqlsrv32 (registry DSN) ==="
SYSWOW="$WINEPREFIX/drive_c/windows/system32"
for f in odbc32.dll odbcint.dll sqlsrv32.dll dbnetlib.dll; do cp -f "/opt/servers/win32dll/$f" "$SYSWOW/$f"; done
REG='C:\windows\system32\reg.exe'
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15=n,msdaps=n,msdatl3=n,msdaosp=n,sqloledb=n,msdasql=n,msdart=n;odbc32=n,odbcint=n,sqlsrv32=n,dbnetlib=n"
wine "$REG" add 'HKLM\Software\ODBC\ODBCINST.INI\ODBC Drivers' /v 'SQL Server' /t REG_SZ /d 'Installed' /f >/dev/null 2>&1
wine "$REG" add 'HKLM\Software\ODBC\ODBCINST.INI\SQL Server' /v Driver /t REG_SZ /d 'C:\windows\system32\sqlsrv32.dll' /f >/dev/null 2>&1
wine "$REG" add 'HKLM\Software\ODBC\ODBC.INI\ODBC Data Sources' /v '172.29.0.10,1433' /t REG_SZ /d 'SQL Server' /f >/dev/null 2>&1
wine "$REG" add 'HKLM\Software\ODBC\ODBC.INI\172.29.0.10,1433' /v Driver /t REG_SZ /d 'C:\windows\system32\sqlsrv32.dll' /f >/dev/null 2>&1
wine "$REG" add 'HKLM\Software\ODBC\ODBC.INI\172.29.0.10,1433' /v Server /t REG_SZ /d '172.29.0.10,1433' /f >/dev/null 2>&1
wine "$REG" add 'HKLM\Software\ODBC\ODBC.INI\172.29.0.10,1433' /v Database /t REG_SZ /d 'THPlatformDB' /f >/dev/null 2>&1
wine "$REG" add 'HKLM\Software\ODBC\ODBC.INI\172.29.0.10,1433' /v UID /t REG_SZ /d 'sa' /f >/dev/null 2>&1
wine "$REG" add 'HKLM\Software\ODBC\ODBC.INI\172.29.0.10,1433' /v PWD /t REG_SZ /d 'MtRoot2026Xz9!' /f >/dev/null 2>&1
wineserver -w 2>/dev/null
WINEDEBUG=err+fixme wine /opt/servers/test_odbc.exe 'DSN=172.29.0.10,1433;UID=sa;PWD=MtRoot2026Xz9!;' 2>"$LOG/B.err" | tee "$LOG/B.out"
echo "--- stderr B ---"; grep -aE "err:(module|odbc)" "$LOG/B.err" | grep -vE "vulkan|ntoskrnl|winebth" | tail -10
echo
echo "=== TEST B2: native DSN-less (Driver={SQL Server}) ==="
WINEDEBUG=err+fixme wine /opt/servers/test_odbc.exe 'Driver={SQL Server};Server=172.29.0.10,1433;Database=THPlatformDB;UID=sa;PWD=MtRoot2026Xz9!;' 2>"$LOG/B2.err" | tee "$LOG/B2.out"
wineserver -k 2>/dev/null
echo
echo "=== restore prefix: remove Win11 ODBC dlls again ==="
rm -f "$SYSWOW/odbc32.dll" "$SYSWOW/odbcint.dll" "$SYSWOW/sqlsrv32.dll" "$SYSWOW/dbnetlib.dll"
cp "$LOG"/*.out "$LOG"/*.err /var/log/mtmjhl/ 2>/dev/null
echo "=== ODBC_TEST_DONE $(date +%T) ==="
