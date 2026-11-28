#!/bin/bash
# Next attack on GameServer: patch KernelEngine.dll Provider=SQLOLEDB.1 -> MSDASQL.1 (UTF-16, equal length)
# + FreeTDS DSN, then test full stack. Also gather COM call trace around the failing CLSID.
set -u
export DISPLAY=:99
export WINEDEBUG=${WINEDEBUG:--all}
LOG=/tmp/gsfix; rm -rf "$LOG"; mkdir -p "$LOG"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 & sleep 1; fi
P32=/opt/servers/wineprefix32
HP=/opt/hp
GUID='{6C736DB1-BD94-11D0-8A23-00AA00B58E10}'
BASE="mscoree,mshtml=;msado15,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n"

echo "=== (1) install unixODBC + FreeTDS in container ==="
apt-get update -qq >/dev/null 2>&1
apt-get install -y -qq unixodbc tdsodbc freetds-bin >/dev/null 2>&1
TDSLIB=$(find / -name 'libtdsodbc.so*' 2>/dev/null | head -1)
printf '[FreeTDS]\nDescription=FreeTDS\nDriver=%s\n' "$TDSLIB" > /etc/odbcinst.ini
printf '[172.29.0.10,1433]\nDriver=FreeTDS\nServer=172.29.0.10\nPort=1433\nTDS_Version=7.4\nClientCharset=UTF-8\nDatabase=THTreasureDB\n' > /etc/odbc.ini
export ODBCINI=/etc/odbc.ini ODBCSYSINI=/etc
echo "isql: $(echo 'SELECT 1' | isql -v '172.29.0.10,1433' sa 'MtRoot2026Xz9!' 2>&1 | grep -c Connected) (1=ok)"

echo "=== (2) patch KernelEngine.dll (backup first) ==="
cp -f "$HP/Unicode/KernelEngine.dll" "$HP/Unicode/KernelEngine.dll.orig" 2>/dev/null
LC_ALL=C perl -0777 -i -pe 's/S\x00Q\x00L\x00O\x00L\x00E\x00D\x00B\x00\x2e\x001\x00/M\x00S\x00D\x00A\x00S\x00Q\x00L\x00\x2e\x001\x00/g' "$HP/Unicode/KernelEngine.dll"
echo "patched occurrences: deleted? check strings:"
LC_ALL=C strings -el "$HP/Unicode/KernelEngine.dll" | grep -iE "Provider=" | head -3

echo "=== (3) start Go services (win64) ==="
export WINEARCH=win64 WINEPREFIX=/opt/wineprefix WINEDLLOVERRIDES="$BASE"
cd "$HP/login" || exit 9
wine server_centre.exe >"$LOG/centre.log" 2>&1 &
sleep 3
wine server_login.exe >"$LOG/login.log" 2>&1 &
sleep 2
wine server_hall.exe -1 >"$LOG/hall.log" 2>&1 &
sleep 6

echo "=== (4) GameServer (win32) with patched KernelEngine + MSDASQL/FreeTDS ==="
export WINEARCH=win32 WINEPREFIX="$P32" WINEDLLOVERRIDES="$BASE;oledb32=b;msdasql=b;odbc32=b"
wine 'C:\windows\system32\reg.exe' add 'HKCR\SQLOLEDB.1\CLSID' /ve /d '{C8B522CB-5CF3-11CE-ADE5-00AA0044773D}' /f >/dev/null 2>&1
cd "$HP/Unicode" || exit 9
WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >"$LOG/game.log" 2>&1 &
sleep 28
echo "=== ports ==="; ss -lnt | grep -E ":100[0-9][0-9]" || echo "no game port"
echo "=== processes ==="; ps aux | grep -i "GameServer.exe" | grep -v grep | awk '{printf "pid=%s rss=%s\n",$2,$6}'
echo "=== game errors ==="; grep -a "err:" "$LOG/game.log" | grep -vE "vulkan|ntoskrnl|setupapi|winebth" | tail -10
echo "=== game non-err lines ==="; grep -avE "fixme:|err:|setupapi|ntoskrnl|winebth|vulkan" "$LOG/game.log" | tail -10
echo "=== centre 注册 ==="; grep -aE "游戏服|注册" "$LOG/centre.log" | tail -6
cp "$LOG"/*.log /var/log/mtmjhl/ 2>/dev/null
WINEPREFIX=/opt/wineprefix wineserver -k 2>/dev/null
WINEPREFIX="$P32" wineserver -k 2>/dev/null
echo "=== GSFIX_DONE $(date +%T) ==="
