#!/bin/bash
# FINAL test round: verify win64 prefix + try GameServer with Wine builtin oledb32 and FreeTDS alias
set -u
export DISPLAY=:99
export WINEDEBUG=${WINEDEBUG:--all}
BASE="mscoree,mshtml=;msado15,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n"
LOG=/tmp/fin; rm -rf "$LOG"; mkdir -p "$LOG"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 & sleep 1; fi
P32=/opt/servers/wineprefix32
SYSWOW="$P32/drive_c/windows/system32"
GUID='{6C736DB1-BD94-11D0-8A23-00AA00B58E10}'

echo "=== (1) Go services in win64 prefix ==="
export WINEARCH=win64 WINEPREFIX=/opt/wineprefix WINEDLLOVERRIDES="$BASE"
cd /opt/hp/login || exit 9
wine server_centre.exe >"$LOG/centre.log" 2>&1 &
sleep 3
wine server_login.exe >"$LOG/login.log" 2>&1 &
sleep 2
wine server_hall.exe -1 >"$LOG/hall.log" 2>&1 &
sleep 8
echo "ports: $(ss -lnt | awk 'NR>1{split($4,a,":"); print a[length(a)]}' | sort -n | uniq | tr '\n' ' ')"
grep -aE "监听|启动|注册成功|panic|error" "$LOG/centre.log" "$LOG/login.log" "$LOG/hall.log" 2>/dev/null | tail -6

echo
echo "=== (2) GameServer T1: builtin oledb32, restored class $(date +%T) ==="
export WINEARCH=win32 WINEPREFIX="$P32" WINEDLLOVERRIDES="$BASE;oledb32=b;msdasql=b"
wine 'C:\windows\system32\reg.exe' add "HKCR\\CLSID\\$GUID\\InprocServer32" /ve /d 'C:\Program Files\Common Files\System\OLE DB\sqloledb.dll' /f >/dev/null 2>&1
wineserver -k 2>/dev/null; sleep 1
cd /opt/hp/Unicode || exit 9
WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >"$LOG/game-T1.log" 2>&1 &
sleep 22
if ss -lnt | grep -qE ":100[0-9][0-9]"; then echo "*** T1 SUCCESS: $(ss -lnt | grep -E ':100[0-9][0-9]' | head -2) ***"; else
  echo "T1 failed:"; grep -a "err:" "$LOG/game-T1.log" | grep -vE "vulkan|ntoskrnl|setupapi|winebth" | tail -6
fi
wineserver -k 2>/dev/null; sleep 1

if ! ss -lnt | grep -qE ":100[0-9][0-9]"; then
  echo
  echo "=== (3) GameServer T2: FreeTDS + MSDASQL + builtin oledb32/odbc32 $(date +%T) ==="
  apt-get update -qq >/dev/null 2>&1
  apt-get install -y -qq unixodbc tdsodbc freetds-bin >/dev/null 2>&1
  TDSLIB=$(find / -name 'libtdsodbc.so*' 2>/dev/null | head -1)
  printf '[FreeTDS]\nDescription=FreeTDS\nDriver=%s\n' "$TDSLIB" > /etc/odbcinst.ini
  printf '[172.29.0.10,1433]\nDriver=FreeTDS\nServer=172.29.0.10\nPort=1433\nTDS_Version=7.4\nClientCharset=UTF-8\nDatabase=THTreasureDB\n' > /etc/odbc.ini
  export ODBCINI=/etc/odbc.ini ODBCSYSINI=/etc
  export WINEDLLOVERRIDES="$BASE;oledb32=b;msdasql=b;odbc32=b"
  wine 'C:\windows\system32\reg.exe' add 'HKCR\SQLOLEDB.1\CLSID' /ve /d '{C8B522CB-5CF3-11CE-ADE5-00AA0044773D}' /f >/dev/null 2>&1
  wineserver -w 2>/dev/null
  echo "isql direct test:"; echo "SELECT 1" | isql -v "172.29.0.10,1433" sa 'MtRoot2026Xz9!' 2>&1 | head -6
  WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >"$LOG/game-T2.log" 2>&1 &
  sleep 26
  if ss -lnt | grep -qE ":100[0-9][0-9]"; then echo "*** T2 SUCCESS ***"; else
    echo "T2 failed:"; grep -a "err:" "$LOG/game-T2.log" | grep -vE "vulkan|ntoskrnl|setupapi|winebth" | tail -8
  fi
fi

echo
echo "=== centre 游戏服注册 ==="
grep -aE "游戏服|注册" "$LOG/centre.log" 2>/dev/null | tail -6
echo "=== final ports ==="
ss -lnt | grep -E ":100[0-9][0-9]" || echo "no game port"
cp "$LOG"/*.log /var/log/mtmjhl/ 2>/dev/null
WINEPREFIX=/opt/wineprefix wineserver -k 2>/dev/null
WINEPREFIX="$P32" wineserver -k 2>/dev/null
echo "=== FIN_DONE $(date +%T) ==="
