#!/bin/bash
# Try to make KernelEngine ADO connection work against SQL Server 2019:
#  Test A: replace dbnetlib with Win11 x86 (supports TLS1.2) - no external deps
#  Test B: FreeTDS + MSDASQL provider alias + unixODBC
set -u
export DISPLAY=:99
export WINEDEBUG=${WINEDEBUG:--all}
BASE_OVR="mscoree,mshtml=;msado15,oledb32,oledb32r,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n"
export WINEDLLOVERRIDES="$BASE_OVR"
LOG=/tmp/fix; rm -rf "$LOG"; mkdir -p "$LOG"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 & sleep 1; fi
P32=/opt/servers/wineprefix32
SYSWOW="$P32/drive_c/windows/system32"

# start Go services (win64)
export WINEARCH=win64 WINEPREFIX=/opt/wineprefix
cd /opt/hp/login || exit 9
wine server_centre.exe >"$LOG/centre.log" 2>&1 &
sleep 3
wine server_login.exe >"$LOG/login.log" 2>&1 &
sleep 2
wine server_hall.exe -1 >"$LOG/hall.log" 2>&1 &
sleep 6
echo "=== Go services up; ports: $(ss -lnt | awk 'NR>1{split($4,a,":"); print a[length(a)]}' | sort -n | uniq | tr '\n' ' ')"

test_game() { # $1=tag $2=extra_overrides
  local tag=$1 extra=${2:-}
  export WINEARCH=win32 WINEPREFIX=/opt/servers/wineprefix32
  export WINEDLLOVERRIDES="$BASE_OVR${extra:+;$extra}"
  cd /opt/hp/Unicode || return 9
  WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >"$LOG/game-$tag.log" 2>&1 &
  sleep 24
  if ss -lnt | grep -qE ":100[0-9][0-9]"; then
    echo "*** SUCCESS($tag): $(ss -lnt | grep -E ':100[0-9][0-9]' | head -3) ***"
    return 0
  fi
  echo "--- $tag failed; last errors:"
  grep -a "err:" "$LOG/game-$tag.log" | grep -vE "vulkan|ntoskrnl|setupapi|winebth" | tail -8
  grep -aE "DBNETLIB|SSL|08001|0800|SQL Server|Login failed|invalid" "$LOG/game-$tag.log" | tail -5
  return 1
}

echo "########## TEST A: Win11 dbnetlib $(date +%T) ##########"
wineserver -k 2>/dev/null; sleep 1
cp -f /opt/servers/win32dll/dbnetlib.dll "$SYSWOW/dbnetlib.dll"
if test_game A1; then :; else
  echo "########## TEST A2: + Win11 schannel/secur32 $(date +%T) ##########"
  wineserver -k 2>/dev/null; sleep 1
  cp -f /opt/servers/win32dll/schannel.dll "$SYSWOW/schannel.dll"
  cp -f /opt/servers/win32dll/secur32.dll "$SYSWOW/secur32.dll"
  test_game A2 "schannel=n;secur32=n"
fi

if ! ss -lnt | grep -qE ":100[0-9][0-9]"; then
  echo "########## TEST B: FreeTDS + MSDASQL $(date +%T) ##########"
  wineserver -k 2>/dev/null; sleep 1
  export WINEDLLOVERRIDES="$BASE_OVR;odbc32=b"
  export ODBCINI=/etc/odbc.ini ODBCSYSINI=/etc
  echo "--- install unixodbc/freetds ---"
  apt-get update -qq >/dev/null 2>&1
  apt-get install -y -qq unixodbc tdsodbc freetds-bin >"$LOG/apt.log" 2>&1
  echo "apt rc=$? ; libtdsodbc: $(dpkg -L tdsodbc 2>/dev/null | grep -m1 libtdsodbc.so)"
  TDSLIB=$(dpkg -L tdsodbc 2>/dev/null | grep -m1 'libtdsodbc.so')
  [ -z "$TDSLIB" ] && TDSLIB=$(find / -name 'libtdsodbc.so*' 2>/dev/null | head -1)
  echo "TDSLIB=$TDSLIB"
  printf '[FreeTDS]\nDescription=FreeTDS\nDriver=%s\n' "$TDSLIB" > /etc/odbcinst.ini
  printf '[172.29.0.10,1433]\nDriver=FreeTDS\nServer=172.29.0.10\nPort=1433\nTDS_Version=7.4\nClientCharset=UTF-8\nDatabase=THTreasureDB\n' > /etc/odbc.ini
  cat /etc/odbcinst.ini /etc/odbc.ini
  echo "--- alias SQLOLEDB.1 -> MSDASQL ---"
  export WINEARCH=win32 WINEPREFIX=/opt/servers/wineprefix32
  wine 'C:\windows\system32\reg.exe' add 'HKCR\SQLOLEDB.1\CLSID' /ve /d '{C8B522CB-5CF3-11CE-ADE5-00AA0044773D}' /f 2>&1 | tail -1
  wine 'C:\windows\system32\reg.exe' add 'HKCR\CLSID\{C8B522CB-5CF3-11CE-ADE5-00AA0044773D}' /v OLEDB_SERVICES /t REG_DWORD /d 4294967295 /f 2>&1 | tail -1
  wineserver -w 2>/dev/null
  test_game B1
  if ! ss -lnt | grep -qE ":100[0-9][0-9]"; then
    echo "--- isql test (FreeTDS direct) ---"
    echo "SELECT 1" | isql -v "172.29.0.10,1433" sa 'MtRoot2026Xz9!' 2>&1 | head -10
  fi
fi

echo "=== centre 游戏服注册 ==="
grep -aE "游戏服|注册" "$LOG/centre.log" | tail -8
echo "=== final ss ==="
ss -lnt | grep -E ":100[0-9][0-9]" || echo "no game port"
echo "=== game log (best case A1/A2/B1) ==="
for f in "$LOG"/game-*.log; do echo "--- $f"; grep -aE "DBNETLIB|SSL|err:oledb|err:ole|err:module|error|08001" "$f" | tail -5; done
cp "$LOG"/*.log /var/log/mtmjhl/ 2>/dev/null
WINEPREFIX=/opt/wineprefix wineserver -k 2>/dev/null
WINEPREFIX=/opt/servers/wineprefix32 wineserver -k 2>/dev/null
echo "=== FIX_DONE $(date +%T) ==="
