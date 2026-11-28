#!/bin/bash
# Quick: check odbc32 unix-side deps (Lead hint), install amd64 unixODBC, retest tester
set -u
export DISPLAY=:99 WINEARCH=win32 WINEPREFIX=/opt/servers/wineprefix32
LOG=/tmp/odt3; rm -rf "$LOG"; mkdir -p "$LOG"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 & sleep 1; fi
echo "=== unix-side odbc32 libs ==="
ls -la /opt/wine-stable/lib/wine/i386-unix/odbc32.so /opt/wine-stable/lib/wine/x86_64-unix/odbc32.so 2>&1
ls -la /usr/lib/x86_64-linux-gnu/libodbc* /usr/lib/i386-linux-gnu/libodbc* 2>&1 | head -10
echo "=== ldd i386-unix odbc32.so ==="
ldd /opt/wine-stable/lib/wine/i386-unix/odbc32.so 2>&1 | head -20
echo
echo "=== install amd64+i386 unixODBC/FreeTDS ==="
apt-get update -qq >/dev/null 2>&1
apt-get install -y -qq unixodbc unixodbc-dev tdsodbc unixodbc:i386 tdsodbc:i386 libodbc2:i386 >"$LOG/apt.log" 2>&1
echo "apt rc=$?"
ls -la /usr/lib/x86_64-linux-gnu/libodbc* /usr/lib/i386-linux-gnu/libodbc* 2>&1 | head -10
echo
echo "=== retest dynamic tester ==="
TDS32=/usr/lib/i386-linux-gnu/odbc/libtdsodbc.so
printf '[FreeTDS]\nDescription=FreeTDS 32-bit\nDriver=%s\n' "$TDS32" > /etc/odbcinst.ini
printf '[172.29.0.10,1433]\nDriver=FreeTDS\nServer=172.29.0.10\nPort=1433\nTDS_Version=7.4\nClientCharset=UTF-8\nDatabase=THPlatformDB\n' > /etc/odbc.ini
export ODBCINI=/etc/odbc.ini ODBCSYSINI=/etc
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15=n,msdaps=n,msdatl3=n,msdaosp=n,sqloledb=n,msdasql=n,msdart=n;odbc32=b"
WINEDEBUG=err+fixme wine /opt/servers/test_odbc.exe 'DSN=172.29.0.10,1433;UID=sa;PWD=MtRoot2026Xz9!;' 2>"$LOG/r.err" | tee "$LOG/r.out"
echo "--- stderr ---"; grep -a "err:" "$LOG/r.err" | grep -vE "vulkan|ntoskrnl|winebth" | tail -10
cp "$LOG"/*.out "$LOG"/*.err /var/log/mtmjhl/ 2>/dev/null
wineserver -k 2>/dev/null
echo "=== ODT3_DONE $(date +%T) ==="
