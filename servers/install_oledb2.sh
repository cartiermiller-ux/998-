#!/bin/bash
# Install native 32-bit MDAC into wine prefix at the *standard Windows paths*
# (native DLLs self-register hardcoded InprocServer32 paths like
#  C:\Program Files (x86)\Common Files\System\ADO\msado15.dll)
set -u
PREFIX=/opt/wineprefix
SRC=/opt/servers/oledb
SYSWOW=$PREFIX/drive_c/windows/syswow64
ADODIR="$PREFIX/drive_c/Program Files (x86)/Common Files/System/ADO"
OLEDBDIR="$PREFIX/drive_c/Program Files (x86)/Common Files/System/Ole DB"
export WINEPREFIX=$PREFIX
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15,oledb32,oledb32r,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n"
export WINEDEBUG=${WINEDEBUG:--all}
export DISPLAY=:99
if ! xdpyinfo -display :99 >/dev/null 2>&1; then
  Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/tmp/xvfb.log 2>&1 &
  sleep 1
fi
mkdir -p "$ADODIR" "$OLEDBDIR"
cp -fv "$SRC"/*.dll "$SRC"/*.rll "$SYSWOW"/ >/dev/null 2>&1
cp -fv "$SRC/msado15.dll" "$ADODIR"/ >/dev/null 2>&1
for f in oledb32.dll oledb32r.dll msdaps.dll msdatl3.dll msdaosp.dll sqloledb.dll sqloledb.rll msdasql.dll msdasqlr.dll; do
  cp -f "$SRC/$f" "$OLEDBDIR"/ 2>/dev/null
done
echo "=== registered locations ==="
ls -la "$ADODIR" "$OLEDBDIR" | head -25
echo "=== re-register from standard paths (32-bit regsvr32) ==="
REGSVR='C:\windows\syswow64\regsvr32.exe'
wine "$REGSVR" /s "C:\\Program Files (x86)\\Common Files\\System\\ADO\\msado15.dll" 2>&1 | tail -2; echo "msado15 rc=$?"
wine "$REGSVR" /s "C:\\Program Files (x86)\\Common Files\\System\\Ole DB\\oledb32.dll" 2>&1 | tail -2; echo "oledb32 rc=$?"
wine "$REGSVR" /s "C:\\Program Files (x86)\\Common Files\\System\\Ole DB\\msdaps.dll" 2>&1 | tail -2; echo "msdaps rc=$?"
wine "$REGSVR" /s "C:\\Program Files (x86)\\Common Files\\System\\Ole DB\\msdaosp.dll" 2>&1 | tail -2; echo "msdaosp rc=$?"
wine "$REGSVR" /s "C:\\Program Files (x86)\\Common Files\\System\\Ole DB\\sqloledb.dll" 2>&1 | tail -2; echo "sqloledb rc=$?"
wine "$REGSVR" /s "C:\\Program Files (x86)\\Common Files\\System\\Ole DB\\msdasql.dll" 2>&1 | tail -2; echo "msdasql rc=$?"
wineserver -w 2>/dev/null
echo "=== registry verify (32-bit view) ==="
wine 'C:\windows\syswow64\reg.exe' query 'HKCR\CLSID\{00000507-0000-0010-8000-00AA006D2EA4}\InprocServer32' 2>&1 | head -8
wine 'C:\windows\syswow64\reg.exe' query 'HKCR\CLSID\{0C7FF16C-38E3-11cf-97B2-0080C83D91C1}\InprocServer32' 2>&1 | head -8
wine 'C:\windows\syswow64\reg.exe' query 'HKCR\SQLOLEDB.1' 2>&1 | head -8
echo "=== DONE $(date +%T) ==="
