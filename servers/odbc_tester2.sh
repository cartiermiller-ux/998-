#!/bin/bash
# Build tester two ways: dynamic LoadLibrary AND direct -lodbc32 import; run under Wine with FreeTDS stack
set -u
export DISPLAY=:99 WINEARCH=win32 WINEPREFIX=/opt/servers/wineprefix32
LOG=/tmp/odt2; rm -rf "$LOG"; mkdir -p "$LOG"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 & sleep 1; fi
echo "=== install mingw + i386 odbc ==="
apt-get update -qq >/dev/null 2>&1
apt-get install -y -qq gcc-mingw-w64-i686 unixodbc:i386 tdsodbc:i386 libodbc2:i386 >"$LOG/apt.log" 2>&1
echo "apt rc=$?"
echo "=== compile dynamic ==="
i686-w64-mingw32-gcc -O1 -o /opt/servers/test_odbc.exe /opt/servers/test_odbc.c 2>"$LOG/b1.log"; echo "b1 rc=$?"
echo "=== compile direct-link (-lodbc32) ==="
i686-w64-mingw32-gcc -DDIRECT_ODBC -O1 -o /opt/servers/test_odbc2.exe /opt/servers/test_odbc.c -lodbc32 2>"$LOG/b2.log"; echo "b2 rc=$?"
tail -5 "$LOG/b2.log"
ls -la /opt/servers/test_odbc*.exe
echo "=== FreeTDS DSN ==="
TDS32=/usr/lib/i386-linux-gnu/odbc/libtdsodbc.so
printf '[FreeTDS]\nDescription=FreeTDS 32-bit\nDriver=%s\n' "$TDS32" > /etc/odbcinst.ini
printf '[172.29.0.10,1433]\nDriver=FreeTDS\nServer=172.29.0.10\nPort=1433\nTDS_Version=7.4\nClientCharset=UTF-8\nDatabase=THPlatformDB\n' > /etc/odbc.ini
export ODBCINI=/etc/odbc.ini ODBCSYSINI=/etc
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15=n,msdaps=n,msdatl3=n,msdaosp=n,sqloledb=n,msdasql=n,msdart=n;odbc32=b"
echo
echo "=== RUN 1: dynamic exe ==="
WINEDEBUG=err+fixme wine /opt/servers/test_odbc.exe 'DSN=172.29.0.10,1433;UID=sa;PWD=MtRoot2026Xz9!;' 2>"$LOG/r1.err" | tee "$LOG/r1.out"
grep -a "err:" "$LOG/r1.err" | grep -vE "vulkan|ntoskrnl|winebth" | tail -6
wineserver -k 2>/dev/null; sleep 1
echo
echo "=== RUN 2: direct-link exe ==="
WINEDEBUG=err+fixme wine /opt/servers/test_odbc2.exe 'DSN=172.29.0.10,1433;UID=sa;PWD=MtRoot2026Xz9!;' 2>"$LOG/r2.err" | tee "$LOG/r2.out"
grep -a "err:" "$LOG/r2.err" | grep -vE "vulkan|ntoskrnl|winebth" | tail -8
wineserver -k 2>/dev/null
cp "$LOG"/*.out "$LOG"/*.err /var/log/mtmjhl/ 2>/dev/null
echo "=== ODT2_DONE $(date +%T) ==="
