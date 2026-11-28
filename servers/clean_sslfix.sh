#!/bin/bash
# CLEAN test: restore CLSID, then A1 (Win11 dbnetlib) -> A2 (+Win11 schannel) -> B1 (FreeTDS+MSDASQL)
set -u
export DISPLAY=:99
export WINEDEBUG=${WINEDEBUG:--all}
BASE_OVR="mscoree,mshtml=;msado15,oledb32,oledb32r,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n"
LOG=/tmp/cln; rm -rf "$LOG"; mkdir -p "$LOG"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 & sleep 1; fi
P32=/opt/servers/wineprefix32
SYSWOW="$P32/drive_c/windows/system32"
GUID='{6C736DB1-BD94-11D0-8A23-00AA00B58E10}'
DLL='C:\Program Files\Common Files\System\OLE DB\sqloledb.dll'

echo "=== (0) restore CLSID {6C736DB1} -> sqloledb.dll ==="
export WINEARCH=win32 WINEPREFIX="$P32"
wine 'C:\windows\system32\reg.exe' add "HKCR\\CLSID\\$GUID\\InprocServer32" /ve /d "$DLL" /f 2>&1 | tail -1
wine 'C:\windows\system32\reg.exe' add "HKCR\\CLSID\\$GUID\\InprocServer32" /v ThreadingModel /d Both /f 2>&1 | tail -1
wineserver -k 2>/dev/null; sleep 1

echo "=== (1) start Go services (win64) ==="
export WINEARCH=win64 WINEPREFIX=/opt/wineprefix
cd /opt/hp/login || exit 9
wine server_centre.exe >"$LOG/centre.log" 2>&1 &
sleep 3
wine server_login.exe >"$LOG/login.log" 2>&1 &
sleep 2
wine server_hall.exe -1 >"$LOG/hall.log" 2>&1 &
sleep 8
GO_PORTS=$(ss -lnt | awk 'NR>1{split($4,a,":"); print a[length(a)]}' | sort -n | uniq | tr '\n' ' ')
echo "=== Go service ports: $GO_PORTS"
if ! echo "$GO_PORTS" | grep -qE "18400"; then echo "!!! Go services failed to start, aborting"; fi

test_game() {
  local tag=$1 extra=${2:-} wait=${3:-24}
  export WINEARCH=win32 WINEPREFIX="$P32"
  export WINEDLLOVERRIDES="$BASE_OVR${extra:+;$extra}"
  cd /opt/hp/Unicode || return 9
  WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >"$LOG/game-$tag.log" 2>&1 &
  sleep "$wait"
  if ss -lnt | grep -qE ":100[0-9][0-9]"; then
    echo "*** SUCCESS($tag): $(ss -lnt | grep -E ':100[0-9][0-9]' | head -2 | tr '\n' ' ') ***"
    return 0
  fi
  echo "--- $tag failed:"
  grep -a "err:" "$LOG/game-$tag.log" | grep -vE "vulkan|ntoskrnl|setupapi|winebth" | tail -6
  grep -aE "DBNETLIB|SSL|08001|Login failed|OLE DB|SQL Server" "$LOG/game-$tag.log" | tail -4
  wineserver -k 2>/dev/null; sleep 1
  return 1
}

echo "########## A1: Win11 dbnetlib, builtin schannel $(date +%T) ##########"
cp -f /opt/servers/win32dll/dbnetlib.dll "$SYSWOW/dbnetlib.dll"
# restore builtin schannel/secur32 (delete native overrides if previously copied)
rm -f "$SYSWOW/schannel.dll" "$SYSWOW/secur32.dll" 2>/dev/null
test_game A1

if ! ss -lnt | grep -qE ":100[0-9][0-9]"; then
  echo "########## A2: + Win11 native schannel/secur32 $(date +%T) ##########"
  cp -f /opt/servers/win32dll/schannel.dll "$SYSWOW/schannel.dll"
  cp -f /opt/servers/win32dll/secur32.dll "$SYSWOW/secur32.dll"
  test_game A2 "schannel=n;secur32=n"
fi

if ! ss -lnt | grep -qE ":100[0-9][0-9]"; then
  echo "########## B1: FreeTDS + MSDASQL $(date +%T) ##########"
  export WINEDLLOVERRIDES="$BASE_OVR;odbc32=b"
  export ODBCINI=/etc/odbc.ini ODBCSYSINI=/etc
  apt-get update -qq >/dev/null 2>&1
  apt-get install -y -qq unixodbc tdsodbc freetds-bin >"$LOG/apt.log" 2>&1
  echo "apt rc=$?"
  TDSLIB=$(find / -name 'libtdsodbc.so*' 2>/dev/null | head -1)
  echo "TDSLIB=$TDSLIB"
  printf '[FreeTDS]\nDescription=FreeTDS\nDriver=%s\n' "$TDSLIB" > /etc/odbcinst.ini
  printf '[172.29.0.10,1433]\nDriver=FreeTDS\nServer=172.29.0.10\nPort=1433\nTDS_Version=7.4\nClientCharset=UTF-8\nDatabase=THTreasureDB\n' > /etc/odbc.ini
  export WINEARCH=win32 WINEPREFIX="$P32"
  wine 'C:\windows\system32\reg.exe' add 'HKCR\SQLOLEDB.1\CLSID' /ve /d '{C8B522CB-5CF3-11CE-ADE5-00AA0044773D}' /f 2>&1 | tail -1
  wineserver -w 2>/dev/null
  test_game B1 "" 26
fi

echo "=== centre 游戏服注册 ==="
grep -aE "游戏服|注册" "$LOG/centre.log" | tail -8
echo "=== final ports ==="
ss -lnt | grep -E ":100[0-9][0-9]" || echo "no game port"
cp "$LOG"/*.log /var/log/mtmjhl/ 2>/dev/null
WINEPREFIX=/opt/wineprefix wineserver -k 2>/dev/null
WINEPREFIX="$P32" wineserver -k 2>/dev/null
echo "=== CLEAN_DONE $(date +%T) ==="
