#!/bin/bash
# Try assigning missing CLSID {6C736DB1...} to candidate DLLs, full-stack GameServer test each time
set -u
export DISPLAY=:99
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15,oledb32,oledb32r,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n"
export WINEDEBUG=${WINEDEBUG:--all}
LOG=/tmp/try; rm -rf "$LOG"; mkdir -p "$LOG"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 & sleep 1; fi

# start Go services once (win64)
export WINEARCH=win64 WINEPREFIX=/opt/wineprefix
cd /opt/hp/login || exit 9
wine server_centre.exe >"$LOG/centre.log" 2>&1 &
sleep 3
wine server_login.exe >"$LOG/login.log" 2>&1 &
sleep 2
wine server_hall.exe -1 >"$LOG/hall.log" 2>&1 &
sleep 5

export WINEARCH=win32 WINEPREFIX=/opt/servers/wineprefix32
REG='C:\windows\system32\reg.exe'
GUID='{6C736DB1-BD94-11D0-8A23-00AA00B58E10}'
declare -A CAND=(
  [msado15]='C:\Program Files\Common Files\System\ADO\msado15.dll'
  [msdasql]='C:\Program Files\Common Files\System\OLE DB\msdasql.dll'
  [oledb32]='C:\Program Files\Common Files\System\OLE DB\oledb32.dll'
  [msdaps]='C:\Program Files\Common Files\System\OLE DB\msdaps.dll'
)
cd /opt/hp/Unicode || exit 9
for name in msado15 msdasql oledb32 msdaps; do
  dll=${CAND[$name]}
  echo "########## TRY $name : $dll $(date +%T) ##########"
  wineserver -k 2>/dev/null; sleep 1
  wine "$REG" add "HKCR\\CLSID\\$GUID\\InprocServer32" /ve /d "$dll" /f >/dev/null 2>&1
  wine "$REG" add "HKCR\\CLSID\\$GUID\\InprocServer32" /v ThreadingModel /d Both /f >/dev/null 2>&1
  wineserver -w 2>/dev/null
  WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >"$LOG/game-$name.log" 2>&1 &
  sleep 22
  if ss -lnt | grep -qE ":1006[0-9]"; then
    echo "*** SUCCESS with $name: port 10066 LISTENING ***"
    ss -lnt | grep -E ":100[0-9][0-9]"
    break
  else
    echo "--- no port; errors: ---"
    grep -a "err:" "$LOG/game-$name.log" | grep -vE "vulkan|ntoskrnl|setupapi|winebth" | tail -6
  fi
  wineserver -k 2>/dev/null
  sleep 1
done

echo "=== centre 游戏服注册 ==="
grep -aE "游戏服|注册" "$LOG/centre.log" | tail -8
echo "=== final ss ==="
ss -lnt | grep -E ":100[0-9][0-9]" || echo "no game port"
cp "$LOG"/*.log /var/log/mtmjhl/ 2>/dev/null
WINEPREFIX=/opt/wineprefix wineserver -k 2>/dev/null
WINEPREFIX=/opt/servers/wineprefix32 wineserver -k 2>/dev/null
echo "=== TRY_DONE $(date +%T) ==="
