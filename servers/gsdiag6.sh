#!/bin/bash
# GS diag 6: TDSDUMP + unixODBC trace to see the exact RPC failure
set -u
export DISPLAY=:99
export WINEARCH=win32
export WINEPREFIX=/opt/servers/wineprefix32
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n;msdasql=n;odbc32=b"
LOG=/tmp/gsd6; rm -rf "$LOG"; mkdir -p "$LOG"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 & sleep 1; fi
apt-get update -qq >/dev/null 2>&1
apt-get install -y -qq unixodbc:i386 tdsodbc:i386 libodbc2:i386 x11-utils x11-apps imagemagick >/dev/null 2>&1
TDS32=/usr/lib/i386-linux-gnu/odbc/libtdsodbc.so
cat > /etc/odbcinst.ini <<EOF
[ODBC]
Trace = Yes
TraceFile = /tmp/odbc.trace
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
Database=THPlatformDB
EOF
export ODBCINI=/etc/odbc.ini ODBCSYSINI=/etc
export TDSDUMP=/tmp/tds.log
rm -f /tmp/odbc.trace /tmp/tds.log
echo "=== GameServer run $(date +%T) ==="
cd /opt/hp/Unicode || exit 9
WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >"$LOG/game.log" 2>&1 &
sleep 20
echo "=== odbc trace around SQLExecute/diag ==="
grep -aE "SQLExecute|SQLPrepare|SQLBindParameter|SQLGetDiagRec|SQLSTATE|Message" /tmp/odbc.trace 2>/dev/null | tail -50
echo "=== tds log (last 80 lines) ==="
tail -80 /tmp/tds.log 2>/dev/null
echo "=== tds errors ==="
grep -aiE "error|failed|message|exception" /tmp/tds.log 2>/dev/null | tail -30
echo "=== screenshot ==="
xwd -root -silent -out /tmp/root.xwd 2>/dev/null && convert /tmp/root.xwd /var/log/mtmjhl/gs_screen6.png 2>/dev/null && echo saved
cp /tmp/tds.log /var/log/mtmjhl/tds.log 2>/dev/null
cp /tmp/odbc.trace /var/log/mtmjhl/odbc.trace 2>/dev/null
wineserver -k 2>/dev/null
echo "=== GSDIAG6_DONE $(date +%T) ==="
