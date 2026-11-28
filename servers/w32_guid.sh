#!/bin/bash
set -u
export WINEARCH=win32
export WINEPREFIX=/opt/servers/wineprefix32
export DISPLAY=:99
export WINEDLLOVERRIDES="mscoree,mshtml="
export WINEDEBUG=${WINEDEBUG:--all}
REG='C:\windows\system32\reg.exe'
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/tmp/xvfb.log 2>&1 & sleep 1; fi
echo "=== grep 6C736DB1 in wine share/registry scripts ==="
grep -rail "6C736DB1" /opt/wine-stable/share/wine/ 2>/dev/null | head -5
grep -aiB3 -A3 "6C736DB1" /opt/wine-stable/share/wine/wine.inf 2>/dev/null | head -20
echo
echo "=== wine builtin dlls msda/oledb/odbc ==="
ls /opt/wine-stable/lib/wine/i386-windows/ | grep -iE "msda|oledb|odbc|sql" | head -20
echo
echo "=== wine.inf classes for MSDASQL / OLEDB ==="
grep -aiE "MSDASQL|OLEDB|SQLOLEDB" /opt/wine-stable/share/wine/wine.inf 2>/dev/null | head -20
echo
echo "=== query 'MSDASQL Enumerator' / 'MSDASQL ErrorLookup' CLSIDs ==="
for k in 'HKCR\MSDASQL Enumerator\CLSID' 'HKCR\MSDASQLEnumerator\CLSID' 'HKCR\MSDASQLErrorLookup\CLSID'; do
  echo "--- $k"; wine "$REG" query "$k" 2>&1 | head -5
done
echo
echo "=== search all registry for 6C736DB1 ==="
grep -ai "6C736DB1\|6c736db1" /opt/servers/wineprefix32/*.reg 2>/dev/null | head -5 || echo "not in prefix reg"
echo "=== search MDAC-installed DLLs for GUID (binary) ==="
for f in "/opt/servers/wineprefix32/drive_c/Program Files/Common Files/System/OLE DB/"*.dll; do
  if grep -aq "$(printf '\xb1\x6d\x73\x6c\x94\xbd\xd0\x11\x8a\x23\x00\xaa\x00\xb5\x8e\x10')" "$f" 2>/dev/null; then echo "GUID FOUND in $f"; fi
done
for f in /opt/servers/wineprefix32/drive_c/windows/system32/msad*.dll /opt/servers/wineprefix32/drive_c/windows/system32/msdart.dll; do
  if grep -aq "$(printf '\xb1\x6d\x73\x6c\x94\xbd\xd0\x11\x8a\x23\x00\xaa\x00\xb5\x8e\x10')" "$f" 2>/dev/null; then echo "GUID FOUND in $f"; fi
done
wineserver -k 2>/dev/null
echo "=== DONE $(date +%T) ==="
