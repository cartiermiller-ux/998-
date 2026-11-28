#!/bin/bash
# Install native 32-bit MDAC (ADO + SQLOLEDB provider) into the wine prefix
set -u
PREFIX=/opt/wineprefix
SRC=/opt/servers/oledb
SYSWOW=$PREFIX/drive_c/windows/syswow64
export WINEPREFIX=$PREFIX
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15,oledb32,oledb32r,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n"
export WINEDEBUG=${WINEDEBUG:--all}
export DISPLAY=:99
if ! xdpyinfo -display :99 >/dev/null 2>&1; then
  Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/tmp/xvfb.log 2>&1 &
  sleep 1
fi
echo "=== copying dlls to syswow64 ==="
cp -fv "$SRC"/*.dll "$SRC"/*.rll "$SYSWOW"/ 2>&1 | tail -15
echo "=== registering COM servers (32-bit regsvr32) ==="
REGSVR='C:\windows\syswow64\regsvr32.exe'
for d in oledb32.dll msdaps.dll msdatl3.dll msdaosp.dll sqloledb.dll msdasql.dll msado15.dll; do
  wine "$REGSVR" /s "$d" 2>&1 | tail -2
  echo "  $d rc=$?"
done
wineserver -w 2>/dev/null
echo "=== verify HKCR\\SQLOLEDB.1 ==="
wine reg query 'HKCR\SQLOLEDB.1' 2>&1 | head -10
echo "=== verify files ==="
ls -la "$SYSWOW/msado15.dll" "$SYSWOW/oledb32.dll" "$SYSWOW/sqloledb.dll" "$SYSWOW/msdart.dll" 2>&1
echo "=== DONE $(date +%T) ==="
