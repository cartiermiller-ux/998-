#!/bin/bash
# GS diag 3: unixODBC trace (exact SQL error) + X11 screenshot of GameServer windows
set -u
export DISPLAY=:99
export WINEARCH=win32
export WINEPREFIX=/opt/servers/wineprefix32
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n;msdasql=n;odbc32=b"
LOG=/tmp/gsd3; rm -rf "$LOG"; mkdir -p "$LOG"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 & sleep 1; fi
echo "=== install tools ==="
apt-get update -qq >/dev/null 2>&1
apt-get install -y -qq x11-utils x11-apps imagemagick unixodbc tdsodbc freetds-bin >/dev/null 2>&1
echo "xwd=$(command -v xwd) convert=$(command -v convert)"
TDSLIB=$(find / -name 'libtdsodbc.so*' 2>/dev/null | head -1)
cat > /etc/odbcinst.ini <<EOF
[ODBC]
Trace = Yes
TraceFile = /tmp/odbc.trace
[FreeTDS]
Description=FreeTDS
Driver=$TDSLIB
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
rm -f /tmp/odbc.trace
echo "isql test: $(echo 'SELECT 1' | isql -v '172.29.0.10,1433' sa 'MtRoot2026Xz9!' 2>&1 | grep -c Connected)"
echo "=== GameServer run $(date +%T) ==="
cd /opt/hp/Unicode || exit 9
WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >"$LOG/game.log" 2>&1 &
sleep 18
echo "=== windows ==="
xwininfo -root -tree 2>&1 | head -25
echo "=== screenshot ==="
xwd -root -silent -out /tmp/root.xwd 2>/dev/null && convert /tmp/root.xwd /var/log/mtmjhl/gs_screen.png 2>/dev/null && echo "saved screenshot $(ls -la /var/log/mtmjhl/gs_screen.png | awk '{print $5}') bytes"
echo "=== unixODBC trace errors ==="
grep -aiE "error|fail|diag|SQLSTATE|unable|cannot|refused|login" /tmp/odbc.trace 2>/dev/null | tail -40
echo "=== odbc trace tail ==="
tail -40 /tmp/odbc.trace 2>/dev/null
echo "=== errors ==="
grep -a "err:" "$LOG/game.log" | grep -vE "vulkan|ntoskrnl|setupapi|winebth" | tail -10
cp "$LOG"/*.log /var/log/mtmjhl/ 2>/dev/null
wineserver -k 2>/dev/null
echo "=== GSDIAG3_DONE $(date +%T) ==="
