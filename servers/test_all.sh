#!/bin/bash
# FULL stack test: 3 Go services (win64 prefix) + GameServer (win32 prefix, MDAC28)
set -u
export DISPLAY=:99
export WINEDEBUG=${WINEDEBUG:--all}
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15,oledb32,oledb32r,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n"
LOG=/tmp/all; rm -rf "$LOG"; mkdir -p "$LOG"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 & sleep 1; fi
SID=${1:-470}
PREFIX32=${PREFIX32:-/opt/servers/wineprefix32}

echo "=== prefix32 sanity: $(ls "$PREFIX32/drive_c/windows/system32/mfc140u.dll" 2>&1) ==="
echo "=== start Go services (win64 prefix) $(date +%T) ==="
export WINEARCH=win64
export WINEPREFIX=/opt/wineprefix
cd /opt/hp/login || exit 9
wine server_centre.exe >"$LOG/centre.log" 2>&1 &
sleep 3
wine server_login.exe >"$LOG/login.log" 2>&1 &
sleep 2
wine server_hall.exe -1 >"$LOG/hall.log" 2>&1 &
sleep 6

echo "=== start GameServer /ServerID:$SID (win32 prefix) $(date +%T) ==="
export WINEARCH=win32
export WINEPREFIX="$PREFIX32"
cd /opt/hp/Unicode || exit 9
WINEDEBUG=err+fixme wine GameServer.exe "/ServerID:$SID" >"$LOG/game.log" 2>&1 &
sleep 30

echo "=== ss -lntp ==="
ss -lntp 2>/dev/null
echo "=== listening ports ==="
ss -lnt 2>/dev/null | awk 'NR>1{split($4,a,":"); print a[length(a)]}' | sort -n | uniq | tr '\n' ' '; echo
echo "=== processes/rss ==="
ps aux | grep -iE "\.exe" | grep -v grep | awk '{printf "pid=%-7s rss=%-8s pcpu=%-5s %s\n",$2,$6,$3,substr($0,index($0,$11),70)}'
echo "=== centre: 游戏服注册 ==="
grep -aE "游戏服|GameServer|注册" "$LOG/centre.log" | tail -15
echo "=== game log: non-setupapi/non-fixme lines ==="
grep -avE "fixme:|setupapi|ntoskrnl|winebth" "$LOG/game.log" | tail -30
echo "=== game log errors ==="
grep -aE "err:ole|err:oledb|err:module|Provider|TDS|SQL|db" "$LOG/game.log" | tail -15
echo "=== new files ==="
find /opt/hp/Unicode /opt/hp/login -maxdepth 2 -newermt '-3 minutes' -type f 2>/dev/null | grep -v "\.log$" | head -15
echo "=== established 1433 conns ==="
ss -tnp 2>/dev/null | grep "1433" | head -8
cp "$LOG"/*.log /var/log/mtmjhl/ 2>/dev/null
WINEPREFIX=/opt/wineprefix wineserver -k 2>/dev/null
WINEPREFIX=/opt/servers/wineprefix32 wineserver -k 2>/dev/null
echo "=== ALL_DONE $(date +%T) ==="
