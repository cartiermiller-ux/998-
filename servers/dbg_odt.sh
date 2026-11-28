#!/bin/bash
# Debug why LoadLibrary(odbc32) fails in the tester under Wine
set -u
export DISPLAY=:99 WINEARCH=win32 WINEPREFIX=/opt/servers/wineprefix32
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/tmp/x.log 2>&1 & sleep 1; fi
echo "=== wine exe sanity ==="
wine cmd /c "echo HI" 2>&1 | tail -2
echo "=== DllOverrides in prefix ==="
wine 'C:\windows\system32\reg.exe' query 'HKLM\Software\Wine\DllOverrides' 2>&1 | head -25
echo "=== does system32/odbc32.dll exist in prefix? ==="
ls -la /opt/servers/wineprefix32/drive_c/windows/system32/odbc32.dll 2>&1
echo "=== Wine builtin odbc32 exists? ==="
ls -la /opt/wine-stable/lib/wine/i386-windows/odbc32.dll 2>&1
echo "=== loaddll trace with override odbc32=b ==="
export WINEDLLOVERRIDES="mscoree,mshtml=;odbc32=b"
WINEDEBUG=+loaddll wine /opt/servers/test_odbc.exe 'DSN=172.29.0.10,1433;UID=sa;PWD=MtRoot2026Xz9!;' >/tmp/odt1.out 2>/tmp/odt1.err
echo "rc=$?"; head -10 /tmp/odt1.out
grep -aiE "odbc32|Failed to load module" /tmp/odt1.err | head -10
echo "=== loaddll trace WITHOUT overrides ==="
export WINEDLLOVERRIDES="mscoree,mshtml="
WINEDEBUG=+loaddll wine /opt/servers/test_odbc.exe 'DSN=172.29.0.10,1433;UID=sa;PWD=MtRoot2026Xz9!;' >/tmp/odt2.out 2>/tmp/odt2.err
echo "rc=$?"; head -10 /tmp/odt2.out
grep -aiE "odbc32|Failed to load module" /tmp/odt2.err | head -10
echo "=== command line: wine cmd /c dir ==="
wine cmd /c "dir C:\\windows\\system32\\odbc32.dll" 2>&1 | tail -5
wineserver -k 2>/dev/null
echo "=== DBG_DONE ==="
