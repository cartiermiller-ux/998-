#!/bin/bash
set -u
export DISPLAY=:99
LOG=/tmp/gsn7; rm -rf $LOG; mkdir -p $LOG /var/log/mtmjhl
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >$LOG/xvfb.log 2>&1 & sleep 1; fi
if ! command -v convert >/dev/null 2>&1; then
  DEBIAN_FRONTEND=noninteractive apt-get update -qq >/dev/null 2>&1
  DEBIAN_FRONTEND=noninteractive apt-get install -y -qq x11-apps imagemagick >/dev/null 2>&1
fi
export WINEARCH=win32 WINEPREFIX=/opt/wineprefix32
SYS="$WINEPREFIX/drive_c/windows/system32"
for f in odbc32 odbcint sqlsrv32 dbnetlib crypt32 bcrypt ncrypt secur32 sspicli schannel; do
  [ -f /opt/servers/win32dll/$f.dll ] && cp -f /opt/servers/win32dll/$f.dll "$SYS/$f.dll"
done
export WINEDLLOVERRIDES="mscoree,mshtml=;odbc32=n,odbcint=n,sqlsrv32=n,dbnetlib=n,schannel=n;msado15=n,oledb32=n,oledb32r=n,msdaps=n,msdatl3=n,msdaosp=n,sqloledb=n,msdasql=n,msdart=n"
wineserver -k 2>/dev/null; sleep 1
cd /opt/hp/Unicode
WINEDEBUG=+ole wine GameServer.exe /ServerID:470 >$LOG/game.log 2>&1 &
GP=$!
sleep 22
echo "=== windows ==="
xwininfo -root -tree 2>/dev/null | grep -E "gameserver|GameServer|游戏服务器" | head -8
echo "=== screenshot ==="
(xwd -root -silent -out /tmp/root.xwd 2>/dev/null && convert /tmp/root.xwd /var/log/mtmjhl/gs_native7.png 2>/dev/null && echo saved) || echo "screenshot failed"
echo "=== ADO error strings from ole trace ==="
grep -aE "SysAllocStringLen L\"" $LOG/game.log | sed 's/.*SysAllocStringLen //' | tail -25
echo "=== network conns of gameserver (1433?) ==="
ss -tnp 2>/dev/null | grep ":1433" | head -5
echo "=== ss game ports ==="
ss -lnt 2>/dev/null | grep -E ":100[0-9][0-9]" || echo "NO GAME PORT"
echo "=== non-trace log ==="
grep -avE "fixme:|trace:|err:winediag|setupapi|ntoskrnl|winebth|vulkan" $LOG/game.log | tail -20
kill $GP 2>/dev/null
wineserver -k 2>/dev/null
cp $LOG/game.log /var/log/mtmjhl/ 2>/dev/null
echo "=== DONE $(date +%T) ==="
