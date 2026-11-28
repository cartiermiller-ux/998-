#!/bin/bash
set -u
export DISPLAY=:99
LOG=/tmp/gsl; rm -rf $LOG; mkdir -p $LOG /var/log/mtmjhl
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >$LOG/xvfb.log 2>&1 & sleep 1; fi
if ! command -v convert >/dev/null 2>&1; then
  DEBIAN_FRONTEND=noninteractive apt-get update -qq >/dev/null 2>&1
  DEBIAN_FRONTEND=noninteractive apt-get install -y -qq x11-apps imagemagick >/dev/null 2>&1
fi
export WINEARCH=win64 WINEPREFIX=/opt/wineprefix
cd /opt/hp/login || exit 9
wine server_centre.exe >$LOG/centre.log 2>&1 & sleep 3
wine server_login.exe >$LOG/login.log 2>&1 & sleep 2
wine server_hall.exe -1 >$LOG/hall.log 2>&1 & sleep 3
export WINEARCH=win32 WINEPREFIX=/opt/wineprefix32
SYS="$WINEPREFIX/drive_c/windows/system32"
for f in odbc32 odbcint sqlsrv32 dbnetlib crypt32 bcrypt ncrypt secur32 sspicli schannel; do
  [ -f /opt/servers/win32dll/$f.dll ] && cp -f /opt/servers/win32dll/$f.dll "$SYS/$f.dll"
done
export WINEDLLOVERRIDES="mscoree,mshtml=;odbc32=n,odbcint=n,sqlsrv32=n,dbnetlib=n,schannel=n;msado15=n,oledb32=n,oledb32r=n,msdaps=n,msdatl3=n,msdaosp=n,sqloledb=n,msdasql=n,msdart=n"
wineserver -k 2>/dev/null; sleep 1
cd /opt/hp/Unicode || exit 9
echo "=== start GameServer $(date +%T) ==="
WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >$LOG/game.log 2>&1 &
GP=$!
for i in $(seq 1 20); do
  sleep 5
  alive=no; kill -0 $GP 2>/dev/null && alive=yes
  ports=$(ss -lnt 2>/dev/null | grep -oE ':(100[0-9][0-9])' | tr '\n' ' ')
  echo "t=$((i*5))s alive=$alive ports=$ports"
  if [ "$alive" = "no" ]; then echo "EXITED"; break; fi
  if [ -n "$ports" ]; then break; fi
done
echo "=== windows ==="
xwininfo -root -tree 2>/dev/null | grep -aE "游戏服务器|GameServer" | head -4
echo "=== screenshot ==="
(xwd -root -silent -out /tmp/root.xwd 2>/dev/null && convert /tmp/root.xwd /var/log/mtmjhl/gs_long.png 2>/dev/null && echo saved) || echo "failed"
echo "=== ss all game-range ports ==="
ss -lnt 2>/dev/null | grep -E ":100[0-9][0-9]|:8410|:8550|:18400" || true
echo "=== centre reg ==="
grep -aE "游戏服" $LOG/centre.log | tail -6
echo "=== db conns ==="
ss -tnp 2>/dev/null | grep ":1433" | head -5
echo "=== game.log filtered ==="
grep -avE "fixme:|err:winediag|setupapi|ntoskrnl|winebth|vulkan" $LOG/game.log | tail -25
kill $GP 2>/dev/null
WINEPREFIX=/opt/wineprefix WINEARCH=win64 wineserver -k 2>/dev/null
WINEPREFIX=/opt/wineprefix32 WINEARCH=win32 wineserver -k 2>/dev/null
cp $LOG/game.log $LOG/centre.log /var/log/mtmjhl/ 2>/dev/null
echo "=== DONE $(date +%T) ==="
