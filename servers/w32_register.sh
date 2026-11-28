#!/bin/bash
# Inspect + manually register MDAC COM servers in win32 prefix, then retest GameServe
set -u
export DISPLAY=:99
export WINEPREFIX=/opt/wineprefix32
export WINEDLLOVERRIDES="mscoree,mshtml="
export WINEDEBUG=${WINEDEBUG:--all}
P32=/opt/servers/wineprefix32
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/tmp/xvfb.log 2>&1 & sleep 1; fi
echo "=== registry before: SQLOLEDB / CLSIDs ==="
grep -aiE "SQLOLEDB|6c736db1|C8B522CF|0C7FF16C|00000514-0000-0010" "$P32"/system.reg "$P32"/user.reg 2>/dev/null | head -20
echo "=== manually register OLE DB / ADO dlls ==="
OLEDB="C:\\Program Files\\Common Files\\System\\OLE DB"
ADO="C:\\Program Files\\Common Files\\System\\ADO"
for d in \
  "$ADO\\msado15.dll" \
  "$OLEDB\\oledb32.dll" \
  "$OLEDB\\msdaps.dll" \
  "$OLEDB\\msdaosp.dll" \
  "$OLEDB\\sqloledb.dll" \
  "$OLEDB\\msdasql.dll" ; do
  wine 'C:\windows\system32\regsvr32.exe' /s "$d" 2>&1 | tail -2
  echo "reg $d rc=$?"
done
wineserver -w 2>/dev/null
echo "=== registry after ==="
grep -aiE "6c736db1|SQLOLEDB|0C7FF16C" "$P32"/system.reg "$P32"/user.reg 2>/dev/null | head -20
echo "=== reg query via wine ==="
wine 'C:\windows\system32\reg.exe' query 'HKCR\SQLOLEDB.1' 2>&1 | head -8
wine 'C:\windows\system32\reg.exe' query 'HKCR\CLSID\{6C736DB1-BD94-11D0-8A23-00AA00B58E10}' 2>&1 | head -8
echo
echo "=== retest GameServer /ServerID:470 $(date +%T) ==="
cd /opt/hp/Unicode || exit 9
WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >/tmp/gs32b.log 2>&1 &
sleep 22
echo "--- ss ---"; ss -lnt | grep -E ":100[0-9][0-9]|:184" || echo "no game port"
echo "--- ps ---"; ps aux | grep -i "GameServer.exe" | grep -v grep | awk '{printf "pid=%s rss=%s\n",$2,$6}'
echo "--- errors ---"; grep -aE "err:|oledb|Provider|provider|SQL|TDS|db" /tmp/gs32b.log | tail -25
echo "--- new files ---"; find /opt/hp/Unicode -maxdepth 2 -newermt '-3 minutes' -type f 2>/dev/null | head
cp /tmp/gs32b.log /var/log/mtmjhl/gs_win32b.log 2>/dev/null
wineserver -k 2>/dev/null
echo "=== DONE $(date +%T) ==="
