#!/bin/bash
# Find which MDAC DLL registers CLSID {6C736DB1-BD94-11D0-8A23-00AA00B58E10}
set -u
export DISPLAY=:99
export WINEARCH=win32
export WINEPREFIX=/opt/servers/wineprefix32
export WINEDLLOVERRIDES="mscoree,mshtml="
export WINEDEBUG=${WINEDEBUG:--all}
P32=$WINEPREFIX
GUID='{6C736DB1-BD94-11D0-8A23-00AA00B58E10}'
REG='C:\windows\system32\reg.exe'
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/tmp/xvfb.log 2>&1 & sleep 1; fi
has_class() { wine "$REG" query "HKCR\\CLSID\\$GUID" >/dev/null 2>&1; }
echo "=== baseline: class present? $(has_class && echo YES || echo NO) ==="
# try all DLLs in Ole DB dir and system32 MDAC suspects
for d in \
  'C:\Program Files\Common Files\System\OLE DB\msdadc.dll' \
  'C:\Program Files\Common Files\System\OLE DB\msdaenum.dll' \
  'C:\Program Files\Common Files\System\OLE DB\msdaer.dll' \
  'C:\Program Files\Common Files\System\OLE DB\msdasc.dll' \
  'C:\Program Files\Common Files\System\OLE DB\msdatt.dll' \
  'C:\Program Files\Common Files\System\OLE DB\msdaurl.dll' \
  'C:\Program Files\Common Files\System\OLE DB\msdaosp.dll' \
  'C:\Program Files\Common Files\System\OLE DB\msdasql.dll' \
  'C:\Program Files\Common Files\System\OLE DB\oledb32.dll' \
  'C:\Program Files\Common Files\System\OLE DB\msdaps.dll' \
  'C:\Program Files\Common Files\System\OLE DB\sqloledb.dll' \
  'C:\Program Files\Common Files\System\OLE DB\msdatl3.dll' \
  'C:\Program Files\Common Files\System\OLE DB\sqlxmlx.dll' \
  'C:\windows\system32\msdart.dll' \
  'C:\windows\system32\odbctrac.dll' \
  'C:\windows\system32\msadco.dll' \
  'C:\windows\system32\msadcs.dll' \
  'C:\windows\system32\msadds.dll' \
  'C:\windows\system32\msadox.dll' ; do
  out=$(wine 'C:\windows\system32\regsvr32.exe' /s "$d" 2>&1 | tail -2)
  if has_class; then
    echo "*** CLASS PROVIDED BY: $d  (regsvr: $out) ***"
    wine "$REG" query "HKCR\\CLSID\\$GUID" 2>&1 | head -6
    break
  else
    echo "no: $d  ($out)"
  fi
done
echo "=== final class present? $(has_class && echo YES || echo NO) ==="
wineserver -k 2>/dev/null
echo "=== FIND_DONE ==="
