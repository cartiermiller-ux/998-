#!/bin/bash
# Register ALL MDAC 2.8 component DLLs (including the small stub ones we never registered),
# then test GameServer: does class error disappear and does it get further?
set -u
export DISPLAY=:99
export WINEARCH=win32
export WINEPREFIX=/opt/servers/wineprefix32
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n"
export WINEDEBUG=${WINEDEBUG:--all}
LOG=/tmp/allreg; rm -rf "$LOG"; mkdir -p "$LOG"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 & sleep 1; fi
REG='C:\windows\system32\reg.exe'
GUID='{6C736DB1-BD94-11D0-8A23-00AA00B58E10}'
echo "=== delete manual class entry first ==="
wine "$REG" delete "HKCR\\CLSID\\$GUID" /f 2>&1 | tail -1
wine "$REG" delete "HKCR\\SQLOLEDB.1\\CLSID" /f 2>&1 | tail -1
echo "=== register all MDAC dlls ==="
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
  'C:\Program Files\Common Files\System\OLE DB\msdaora.dll' \
  'C:\Program Files\Common Files\System\OLE DB\msdaps.dll' \
  'C:\windows\system32\msdart.dll' \
  'C:\windows\system32\odbctrac.dll' \
  'C:\windows\system32\msadco.dll' \
  'C:\windows\system32\msadcs.dll' \
  'C:\windows\system32\msadds.dll' \
  'C:\windows\system32\msadox.dll' \
  'C:\windows\system32\msader15.dll' \
  'C:\windows\system32\msador15.dll' \
  'C:\windows\system32\msadrh15.dll' \
  'C:\windows\system32\odbc32.dll' \
  'C:\windows\system32\odbccp32.dll' ; do
  out=$(wine 'C:\windows\system32\regsvr32.exe' /s "$d" 2>&1 | tail -1)
  echo "REG $d -> $out"
done
wineserver -w 2>/dev/null
echo
echo "=== class / provider registry after ==="
wine "$REG" query "HKCR\\CLSID\\$GUID" /s 2>&1 | head -10
wine "$REG" query 'HKCR\SQLOLEDB.1\CLSID' 2>&1 | head -4
wine "$REG" query 'HKCR\MSDASQL.1\CLSID' 2>&1 | head -4
wineserver -k 2>/dev/null; sleep 1
echo
echo "=== GameServer test (no other services) $(date +%T) ==="
cd /opt/hp/Unicode || exit 9
WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >"$LOG/game.log" 2>&1 &
sleep 25
echo "--- ss ---"; ss -lnt | grep -E ":100[0-9][0-9]" || echo "no game port"
echo "--- ps ---"; ps aux | grep -i "GameServer.exe" | grep -v grep | awk '{printf "pid=%s rss=%s\n",$2,$6}'
echo "--- errors ---"; grep -a "err:" "$LOG/game.log" | grep -vE "vulkan|ntoskrnl|setupapi|winebth" | tail -12
echo "--- non-fixme lines ---"; grep -avE "fixme:|err:|setupapi|ntoskrnl|winebth|vulkan" "$LOG/game.log" | tail -8
cp "$LOG"/*.log /var/log/mtmjhl/ 2>/dev/null
wineserver -k 2>/dev/null
echo "=== ALLREG_DONE $(date +%T) ==="
