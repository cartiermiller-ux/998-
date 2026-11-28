#!/bin/bash
# GS diag 4: install 32-bit unixODBC + FreeTDS (i386) for Wine 32-bit process, retest; screenshot dialog
set -u
export DISPLAY=:99
export WINEARCH=win32
export WINEPREFIX=/opt/servers/wineprefix32
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n;msdasql=n;odbc32=b"
LOG=/tmp/gsd4; rm -rf "$LOG"; mkdir -p "$LOG"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 & sleep 1; fi
echo "=== install i386 ODBC stack $(date +%T) ==="
apt-get update -qq >/dev/null 2>&1
apt-get install -y -qq unixodbc unixodbc-dev tdsodbc freetds-bin x11-utils x11-apps imagemagick >/dev/null 2>&1
echo "64bit rc=$?"
apt-get install -y -qq unixodbc:i386 tdsodbc:i386 libodbc2:i386 >"$LOG/apt32.log" 2>&1
echo "i386 rc=$?"
tail -5 "$LOG/apt32.log"
ls -la /usr/lib/i386-linux-gnu/odbc/ 2>/dev/null
TDS32=$(dpkg -L tdsodbc:i386 2>/dev/null | grep -m1 'libtdsodbc.so')
[ -z "$TDS32" ] && TDS32=$(find /usr/lib/i386-linux-gnu -name 'libtdsodbc.so*' 2>/dev/null | head -1)
TDS64=$(find / -name 'libtdsodbc.so' 2>/dev/null | grep -v i386 | head -1)
echo "TDS32=$TDS32  TDS64=$TDS64"
cat > /etc/odbcinst.ini <<EOF
[FreeTDS]
Description=FreeTDS 32-bit
Driver=$TDS32
EOF
cat > /etc/odbc.ini <<EOF
[172.29.0.10,1433]
Driver=FreeTDS
Server=172.29.0.10
Port=1433
TDS_Version=7.4
ClientCharset=UTF-8
Database=THTreasureDB
EOF
export ODBCINI=/etc/odbc.ini ODBCSYSINI=/etc
echo "=== GameServer run $(date +%T) ==="
cd /opt/hp/Unicode || exit 9
WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >"$LOG/game.log" 2>&1 &
sleep 20
echo "=== ss ==="
ss -lnt | grep -E ":100[0-9][0-9]" && echo "*** 10066 LISTENING ***" || echo "no game port"
echo "=== ps ==="
ps aux | grep -i "GameServer.exe" | grep -v grep | awk '{printf "pid=%s rss=%s\n",$2,$6}'
echo "=== windows ==="
xwininfo -root -tree 2>&1 | grep -E "GameServer|游戏" | head -5
echo "=== screenshot ==="
xwd -root -silent -out /tmp/root.xwd 2>/dev/null && convert /tmp/root.xwd /var/log/mtmjhl/gs_screen4.png 2>/dev/null && echo saved
echo "=== errors ==="
grep -a "err:" "$LOG/game.log" | grep -vE "vulkan|ntoskrnl|setupapi|winebth" | tail -12
echo "=== non-fixme ==="
grep -avE "fixme:|err:|setupapi|ntoskrnl|winebth|vulkan" "$LOG/game.log" | tail -10
cp "$LOG"/*.log /var/log/mtmjhl/ 2>/dev/null
wineserver -k 2>/dev/null
echo "=== GSDIAG4_DONE $(date +%T) ==="
