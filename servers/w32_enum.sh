#!/bin/bash
# Register missing OLE DB class(es), then FULL stack test (Go services + GameServer)
set -u
export DISPLAY=:99
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15,oledb32,oledb32r,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n"
export WINEDEBUG=${WINEDEBUG:--all}
LOG=/tmp/enum; rm -rf "$LOG"; mkdir -p "$LOG"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 & sleep 1; fi

# ---------- win32 prefix: register possible missing classes ----------
export WINEARCH=win32
export WINEPREFIX=/opt/servers/wineprefix32
REG='C:\windows\system32\reg.exe'
GUID='{6C736DB1-BD94-11D0-8A23-00AA00B58E10}'
DLL='C:\Program Files\Common Files\System\OLE DB\sqloledb.dll'
echo "=== (1) identify enumerator CLSIDs ==="
for k in 'HKCR\SQLOLEDB Enumerator\CLSID' 'HKCR\SQLOLEDBEnumerator\CLSID'; do
  echo "--- $k"; wine "$REG" query "$k" 2>&1 | head -4
done
echo "=== (2) add class $GUID -> sqloledb.dll ==="
wine "$REG" add "HKCR\\CLSID\\$GUID" /ve /d "SQLOLEDB Enumerator" /f 2>&1 | tail -1
wine "$REG" add "HKCR\\CLSID\\$GUID\\InprocServer32" /ve /d "$DLL" /f 2>&1 | tail -1
wine "$REG" add "HKCR\\CLSID\\$GUID\\InprocServer32" /v ThreadingModel /d Both /f 2>&1 | tail -1
wine "$REG" add "HKCR\\CLSID\\$GUID\\ProgID" /ve /d "SQLOLEDB Enumerator.1" /f 2>&1 | tail -1
wine "$REG" add "HKCR\\CLSID\\$GUID\\VersionIndependentProgID" /ve /d "SQLOLEDB Enumerator" /f 2>&1 | tail -1
wineserver -w 2>/dev/null
wine "$REG" query "HKCR\\CLSID\\$GUID\\InprocServer32" 2>&1 | head -5

# ---------- full stack: Go services win64 ----------
export WINEARCH=win64
export WINEPREFIX=/opt/wineprefix
echo "=== (3) start Go services $(date +%T) ==="
cd /opt/hp/login || exit 9
wine server_centre.exe >"$LOG/centre.log" 2>&1 &
sleep 3
wine server_login.exe >"$LOG/login.log" 2>&1 &
sleep 2
wine server_hall.exe -1 >"$LOG/hall.log" 2>&1 &
sleep 6

# ---------- GameServer win32 ----------
export WINEARCH=win32
export WINEPREFIX=/opt/servers/wineprefix32
echo "=== (4) start GameServer /ServerID:470 $(date +%T) ==="
cd /opt/hp/Unicode || exit 9
WINEDEBUG=err+fixme wine GameServer.exe "/ServerID:470" >"$LOG/game.log" 2>&1 &
sleep 30

echo "=== (5) listening ports ==="
ss -lnt 2>/dev/null | awk 'NR>1{split($4,a,":"); print a[length(a)]}' | sort -n | uniq | tr '\n' ' '; echo
echo "=== (6) processes ==="
ps aux | grep -iE "\.exe" | grep -v grep | awk '{printf "pid=%-7s rss=%-8s pcpu=%-5s %s\n",$2,$6,$3,substr($0,index($0,$11),65)}'
echo "=== (7) centre 游戏服注册 ==="
grep -aE "游戏服|GameServer|注册" "$LOG/centre.log" | tail -12
echo "=== (8) game log (filtered) ==="
grep -avE "fixme:|setupapi|ntoskrnl|winebth|vulkan" "$LOG/game.log" | tail -30
echo "=== (9) established db/correspond conns ==="
ss -tnp 2>/dev/null | grep -E "1433|8410" | head -10
echo "=== (10) new files ==="
find /opt/hp/Unicode /opt/hp/login -maxdepth 2 -newermt '-3 minutes' -type f 2>/dev/null | grep -v "\.log$" | head -10
cp "$LOG"/*.log /var/log/mtmjhl/ 2>/dev/null
WINEPREFIX=/opt/wineprefix wineserver -k 2>/dev/null
WINEPREFIX=/opt/servers/wineprefix32 wineserver -k 2>/dev/null
echo "=== ENUM_DONE $(date +%T) ==="
