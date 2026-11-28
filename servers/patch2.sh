#!/bin/bash
# Correct equal-length patch: UTF-16LE "Provider=SQLOLEDB.1;" (20 chars) -> "Provider=MSDASQL.1;;" (20 chars)
set -u
export DISPLAY=:99
export WINEDEBUG=${WINEDEBUG:--all}
LOG=/tmp/gsp; rm -rf "$LOG"; mkdir -p "$LOG"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 & sleep 1; fi
HP=/opt/hp; P32=/opt/servers/wineprefix32
BASE="mscoree,mshtml=;msado15,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n"

echo "=== (0) formal compose container state (host) ==="
echo "(checked on host separately)"

echo "=== (1) restore + patch KernelEngine.dll (equal length) ==="
if [ -f "$HP/Unicode/KernelEngine.dll.orig" ]; then cp -f "$HP/Unicode/KernelEngine.dll.orig" "$HP/Unicode/KernelEngine.dll"; fi
ls -la "$HP/Unicode/KernelEngine.dll" "$HP/Unicode/KernelEngine.dll.orig" 2>/dev/null
LC_ALL=C perl -0777 -i -pe 's/P\x00r\x00o\x00v\x00i\x00d\x00e\x00r\x00=\x00S\x00Q\x00L\x00O\x00L\x00E\x00D\x00B\x00\x2e\x001\x00\x3b\x00/P\x00r\x00o\x00v\x00i\x00d\x00e\x00r\x00=\x00M\x00S\x00D\x00A\x00S\x00Q\x00L\x00\x2e\x001\x00\x3b\x00\x3b\x00/g' "$HP/Unicode/KernelEngine.dll"
NEW=$(LC_ALL=C grep -c -aP 'P\x00r\x00o\x00v\x00i\x00d\x00e\x00r\x00=\x00M\x00S\x00D\x00A\x00S\x00Q\x00L' "$HP/Unicode/KernelEngine.dll" || true)
OLD=$(LC_ALL=C grep -c -aP 'S\x00Q\x00L\x00O\x00L\x00E\x00D\x00B' "$HP/Unicode/KernelEngine.dll" || true)
SIZE=$(stat -c %s "$HP/Unicode/KernelEngine.dll"); SIZEO=$(stat -c %s "$HP/Unicode/KernelEngine.dll.orig")
echo "patched-new=$NEW  old-left=$OLD  size=$SIZE (orig=$SIZEO) -> must be equal"
if [ "$SIZE" != "$SIZEO" ]; then echo "!!! SIZE MISMATCH, restoring"; cp -f "$HP/Unicode/KernelEngine.dll.orig" "$HP/Unicode/KernelEngine.dll"; fi

echo "=== (2) FreeTDS DSN + provider alias + class restore ==="
apt-get update -qq >/dev/null 2>&1
apt-get install -y -qq unixodbc tdsodbc freetds-bin >/dev/null 2>&1
TDSLIB=$(find / -name 'libtdsodbc.so*' 2>/dev/null | head -1)
printf '[FreeTDS]\nDescription=FreeTDS\nDriver=%s\n' "$TDSLIB" > /etc/odbcinst.ini
printf '[172.29.0.10,1433]\nDriver=FreeTDS\nServer=172.29.0.10\nPort=1433\nTDS_Version=7.4\nClientCharset=UTF-8\nDatabase=THTreasureDB\n' > /etc/odbc.ini
export ODBCINI=/etc/odbc.ini ODBCSYSINI=/etc
echo "isql: $(echo 'SELECT 1' | isql -v '172.29.0.10,1433' sa 'MtRoot2026Xz9!' 2>&1 | grep -c Connected)"
export WINEARCH=win32 WINEPREFIX="$P32"
wine 'C:\windows\system32\reg.exe' add 'HKCR\CLSID\{6C736DB1-BD94-11D0-8A23-00AA00B58E10}\InprocServer32' /ve /d 'C:\Program Files\Common Files\System\OLE DB\sqloledb.dll' /f >/dev/null 2>&1
wineserver -k 2>/dev/null; sleep 1

echo "=== (3) Go services (win64) ==="
export WINEARCH=win64 WINEPREFIX=/opt/wineprefix WINEDLLOVERRIDES="$BASE"
cd "$HP/login" || exit 9
wine server_centre.exe >"$LOG/centre.log" 2>&1 &
sleep 3
wine server_login.exe >"$LOG/login.log" 2>&1 &
sleep 2
wine server_hall.exe -1 >"$LOG/hall.log" 2>&1 &
sleep 6
echo "go ports: $(ss -lnt | awk 'NR>1{split($4,a,":"); print a[length(a)]}' | sort -n | uniq | tr '\n' ' ')"

echo "=== (4) GameServer with patched KernelEngine ($(date +%T)) ==="
export WINEARCH=win32 WINEPREFIX="$P32"
export WINEDLLOVERRIDES="$BASE;msdasql=n;odbc32=b"
export ODBCINI=/etc/odbc.ini ODBCSYSINI=/etc
cd "$HP/Unicode" || exit 9
WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >"$LOG/game.log" 2>&1 &
sleep 28
echo "=== result ==="
ss -lnt | grep -E ":100[0-9][0-9]" && echo "*** 10066 LISTENING ***" || echo "no game port"
ps aux | grep -i "GameServer.exe" | grep -v grep | awk '{printf "pid=%s rss=%s\n",$2,$6}'
grep -a "err:" "$LOG/game.log" | grep -vE "vulkan|ntoskrnl|setupapi|winebth" | tail -10
grep -avE "fixme:|err:|setupapi|ntoskrnl|winebth|vulkan" "$LOG/game.log" | tail -8
echo "=== centre 注册 ==="; grep -aE "游戏服|注册" "$LOG/centre.log" | tail -6
cp "$LOG"/*.log /var/log/mtmjhl/ 2>/dev/null
WINEPREFIX=/opt/wineprefix wineserver -k 2>/dev/null
WINEPREFIX="$P32" wineserver -k 2>/dev/null
echo "=== GSP_DONE $(date +%T) ==="
