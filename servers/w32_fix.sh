#!/bin/bash
# Fix MDAC registration in the REAL win32 prefix (must set WINEARCH=win32!), then test GameServe
set -u
export WINEARCH=win32
export WINEPREFIX=/opt/servers/wineprefix32
export DISPLAY=:99
export WINEDLLOVERRIDES="mscoree,mshtml="
export WINEDEBUG=${WINEDEBUG:--all}
P32=$WINEPREFIX
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/tmp/xvfb.log 2>&1 & sleep 1; fi
REG='C:\windows\system32\reg.exe'
OLEDB='C:\Program Files\Common Files\System\OLE DB'
ADO='C:\Program Files\Common Files\System\ADO'
echo "=== queries BEFORE ==="
for k in 'HKCR\SQLOLEDB.1' 'HKCR\SQLOLEDB' 'HKCR\CLSID\{0C7FF16C-38E3-11d0-97AB-00C04FC2AD98}' 'HKCR\CLSID\{6C736DB1-BD94-11D0-8A23-00AA00B58E10}'; do
  echo "--- $k"; wine "$REG" query "$k" 2>&1 | head -6
done
echo
echo "=== register native MDAC dlls from standard paths ==="
for d in "$ADO\\msado15.dll" "$OLEDB\\msdaps.dll" "$OLEDB\\oledb32.dll" "$OLEDB\\msdasql.dll" "$OLEDB\\msdaosp.dll" "$OLEDB\\sqloledb.dll"; do
  wine 'C:\windows\system32\regsvr32.exe' /s "$d" 2>&1 | tail -2
done
wineserver -w 2>/dev/null
echo
echo "=== explicit registry keys for SQLOLEDB provider ==="
wine "$REG" add 'HKCR\SQLOLEDB.1' /ve /d 'SQLOLEDB.1' /f 2>&1 | tail -1
wine "$REG" add 'HKCR\SQLOLEDB.1\CLSID' /ve /d '{0C7FF16C-38E3-11d0-97AB-00C04FC2AD98}' /f 2>&1 | tail -1
wine "$REG" add 'HKCR\SQLOLEDB' /ve /d 'SQLOLEDB' /f 2>&1 | tail -1
wine "$REG" add 'HKCR\SQLOLEDB\CLSID' /ve /d '{0C7FF16C-38E3-11d0-97AB-00C04FC2AD98}' /f 2>&1 | tail -1
wineserver -w 2>/dev/null
echo
echo "=== queries AFTER ==="
for k in 'HKCR\SQLOLEDB.1\CLSID' 'HKCR\CLSID\{0C7FF16C-38E3-11d0-97AB-00C04FC2AD98}\InprocServer32' 'HKCR\CLSID\{6C736DB1-BD94-11D0-8A23-00AA00B58E10}'; do
  echo "--- $k"; wine "$REG" query "$k" 2>&1 | head -6
done
echo
echo "=== GameServer test /ServerID:470 (WINEARCH=win32) $(date +%T) ==="
cd /opt/hp/Unicode || exit 9
WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >/tmp/gs32c.log 2>&1 &
sleep 24
echo "--- ss ---"; ss -lnt | grep -E ":100[0-9][0-9]|:184" || echo "no game port"
echo "--- ps ---"; ps aux | grep -i "GameServer.exe" | grep -v grep | awk '{printf "pid=%s rss=%s pcpu=%s\n",$2,$6,$3}'
echo "--- errors ---"; grep -aE "err:|oledb|Provider|provider|SQL|TDS|db" /tmp/gs32c.log | tail -25
echo "--- last lines ---"; tail -8 /tmp/gs32c.log
echo "--- new files ---"; find /opt/hp/Unicode -maxdepth 2 -newermt '-3 minutes' -type f 2>/dev/null | head
cp /tmp/gs32c.log /var/log/mtmjhl/gs_win32c.log 2>/dev/null
wineserver -k 2>/dev/null
echo "=== DONE $(date +%T) ==="
