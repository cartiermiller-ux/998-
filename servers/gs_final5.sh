#!/bin/bash
set -u
export DISPLAY=:99
LOG=/tmp/gsf5; rm -rf $LOG; mkdir -p $LOG /var/log/mtmjhl
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >$LOG/xvfb.log 2>&1 & sleep 1; fi
if ! command -v convert >/dev/null 2>&1; then
  DEBIAN_FRONTEND=noninteractive apt-get update -qq >/dev/null 2>&1
  DEBIAN_FRONTEND=noninteractive apt-get install -y -qq x11-apps imagemagick >/dev/null 2>&1
fi
# Go services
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

echo "=== control: test_ado.exe launched FROM /opt/hp/Unicode ==="
cp -f /opt/servers/test_ado.exe /opt/hp/Unicode/_test_ado.exe
cd /opt/hp/Unicode
WINEDEBUG=-all timeout 60 wine _test_ado.exe "Provider=MSDASQL.1;DSN=MTMJHL;UID=sa;PWD=MtRoot2026Xz9!;" 2>&1 | grep -aE "Open\(\)|ADO CONNECT|HRESULT" | head -5
rm -f /opt/hp/Unicode/_test_ado.exe
wineserver -k 2>/dev/null; sleep 1

echo ""
echo "=== GameServer with +loaddll,+ole (25s) ==="
cd /opt/hp/Unicode || exit 9
WINEDEBUG=+loaddll,+ole wine GameServer.exe /ServerID:470 >$LOG/game.log 2>&1 &
GP=$!
sleep 25
echo "--- alive? ---"
if kill -0 $GP 2>/dev/null; then echo "ALIVE"; else wait $GP; echo "EXITED rc=$?"; fi
for m in schannel secur32 crypt32 dbnetlib sqlsrv32; do
  line=$(grep -aiE "Loaded L.*\\\\${m}\.dll" $LOG/game.log | head -1)
  echo "  $m -> $(echo "$line" | sed 's/.*: //' | head -c 70)"
done
echo "--- connection strings + ADO errors (ole trace) ---"
grep -aE "SysAllocStringLen L\"" $LOG/game.log | sed 's/.*SysAllocStringLen //' | tail -30
echo "--- ss ---"
ss -lnt 2>/dev/null | grep -E ":100[0-9][0-9]" || echo "NO GAME PORT"
echo "--- screenshot ---"
(xwd -root -silent -out /tmp/root.xwd 2>/dev/null && convert /tmp/root.xwd /var/log/mtmjhl/gs_final5.png 2>/dev/null && echo saved) || echo "screenshot failed"
echo "--- xwininfo ---"
xwininfo -root -tree 2>/dev/null | grep -aE "游戏服务器|GameServer|错误" | head -5
kill $GP 2>/dev/null
wineserver -k 2>/dev/null
cp $LOG/game.log /var/log/mtmjhl/ 2>/dev/null
echo "=== DONE $(date +%T) ==="
