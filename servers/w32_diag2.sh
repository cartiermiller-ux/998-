#!/bin/bash
# Diagnose the REAL win32 prefix (host path /www/docker/mtmjhl/servers/wineprefix32)
set -u
export DISPLAY=:99
export WINEPREFIX=/opt/servers/wineprefix32
export WINEDLLOVERRIDES="mscoree,mshtml="
export WINEDEBUG=${WINEDEBUG:--all}
P32=/opt/servers/wineprefix32
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/tmp/xvfb.log 2>&1 & sleep 1; fi
echo "=== prefix sanity (should NOT say 'created the configuration directory') ==="
ls -la "$P32" | head -6
wine --version
echo "=== key registry queries ==="
wine 'C:\windows\system32\reg.exe' query 'HKCR\SQLOLEDB.1' 2>&1 | head -10
wine 'C:\windows\system32\reg.exe' query 'HKCR\CLSID\{0C7FF16C-38E3-11d0-97AB-00C04FC2AD98}' 2>&1 | head -10
wine 'C:\windows\system32\reg.exe' query 'HKCR\CLSID\{6C736DB1-BD94-11D0-8A23-00AA00B58E10}' 2>&1 | head -10
echo "=== system32 mdac-ish dlls ==="
ls -la "$P32/drive_c/windows/system32/" 2>/dev/null | grep -iE "msad|oledb|sql|msdart|dbnet|odbc" | head -25
echo "=== Program Files OLE DB ==="
ls -la "$P32/drive_c/Program Files/Common Files/System/OLE DB/" 2>/dev/null
echo "=== temp _mdac28 leftovers ==="
find "$P32/drive_c/windows/Temp" -maxdepth 2 -iname "*mdac*" 2>/dev/null | head -5
echo "=== try regsvr32 sqloledb in REAL prefix ==="
wine 'C:\windows\system32\regsvr32.exe' /s 'C:\Program Files\Common Files\System\OLE DB\sqloledb.dll' 2>&1 | tail -3
echo "regsvr sqloledb rc=$?"
echo "=== module trace for sqloledb load ==="
WINEDEBUG=+module wine 'C:\windows\system32\regsvr32.exe' /s 'C:\Program Files\Common Files\System\OLE DB\sqloledb.dll' >/tmp/sqlmod.log 2>&1
grep -aE "Failed to load module|import_dll|status=c0000" /tmp/sqlmod.log | head -15
echo "=== registry after regsvr ==="
wine 'C:\windows\system32\reg.exe' query 'HKCR\SQLOLEDB.1' 2>&1 | head -8
wine 'C:\windows\system32\reg.exe' query 'HKCR\CLSID\{6C736DB1-BD94-11D0-8A23-00AA00B58E10}' 2>&1 | head -8
wineserver -k 2>/dev/null
echo "=== DONE $(date +%T) ==="
