#!/bin/bash
# Register ADO helper DLLs (msadcf etc.) that may provide CLSID {6C736DB1}, then test GameServe
set -u
export DISPLAY=:99
export WINEARCH=win32
export WINEPREFIX=/opt/servers/wineprefix32
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n"
export WINEDEBUG=${WINEDEBUG:--all}
LOG=/tmp/adoreg; rm -rf "$LOG"; mkdir -p "$LOG"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 & sleep 1; fi
REG='C:\windows\system32\reg.exe'
GUID='{6C736DB1-BD94-11D0-8A23-00AA00B58E10}'
echo "=== register ADO helper dlls ==="
for f in msadcf.dll msadcfr.dll msadco.dll msadcor.dll msadcs.dll msadds.dll msaddsr.dll msader15.dll msador15.dll msado15.dll msadox.dll msadrh15.dll msadcer.dll; do
  d="C:\\windows\\system32\\$f"
  [ -f "/opt/servers/wineprefix32/drive_c/windows/system32/$f" ] || { echo "skip missing $f"; continue; }
  out=$(wine 'C:\windows\system32\regsvr32.exe' /s "$d" 2>&1 | tail -1)
  echo "REG $f -> $out"
done
wineserver -w 2>/dev/null
echo "=== class check ==="
wine "$REG" query "HKCR\\CLSID\\$GUID" /s 2>&1 | head -8
echo "=== SQLOLEDB.1 check/restore ==="
wine "$REG" query 'HKCR\SQLOLEDB.1\CLSID' 2>&1 | head -4
wine 'C:\windows\system32\regsvr32.exe' /s 'C:\Program Files\Common Files\System\OLE DB\sqloledb.dll' 2>&1 | tail -1
wine "$REG" query 'HKCR\SQLOLEDB.1\CLSID' 2>&1 | head -4
wineserver -k 2>/dev/null; sleep 1
echo
echo "=== FreeTDS + GameServer test $(date +%T) ==="
apt-get update -qq >/dev/null 2>&1
apt-get install -y -qq unixodbc tdsodbc freetds-bin >/dev/null 2>&1
TDSLIB=$(find / -name 'libtdsodbc.so*' 2>/dev/null | head -1)
printf '[FreeTDS]\nDescription=FreeTDS\nDriver=%s\n' "$TDSLIB" > /etc/odbcinst.ini
printf '[172.29.0.10,1433]\nDriver=FreeTDS\nServer=172.29.0.10\nPort=1433\nTDS_Version=7.4\nClientCharset=UTF-8\nDatabase=THTreasureDB\n' > /etc/odbc.ini
export ODBCINI=/etc/odbc.ini ODBCSYSINI=/etc
export WINEDLLOVERRIDES="$WINEDLLOVERRIDES;msdasql=n;odbc32=b"
cd /opt/hp/Unicode || exit 9
WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >"$LOG/game.log" 2>&1 &
sleep 28
echo "--- ss ---"; ss -lnt | grep -E ":100[0-9][0-9]" && echo "*** 10066 LISTENING ***" || echo "no game port"
echo "--- ps ---"; ps aux | grep -i "GameServer.exe" | grep -v grep | awk '{printf "pid=%s rss=%s\n",$2,$6}'
echo "--- errors ---"; grep -a "err:" "$LOG/game.log" | grep -vE "vulkan|ntoskrnl|setupapi|winebth" | tail -12
echo "--- non-fixme ---"; grep -avE "fixme:|err:|setupapi|ntoskrnl|winebth|vulkan" "$LOG/game.log" | tail -8
cp "$LOG"/*.log /var/log/mtmjhl/ 2>/dev/null
wineserver -k 2>/dev/null
echo "=== ADOREG_DONE $(date +%T) ==="
