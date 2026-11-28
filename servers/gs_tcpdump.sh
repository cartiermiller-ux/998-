#!/bin/bash
set -u
export DISPLAY=:99
LOG=/tmp/gstd; rm -rf $LOG; mkdir -p $LOG
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >$LOG/xvfb.log 2>&1 & sleep 1; fi
if ! command -v tcpdump >/dev/null 2>&1; then
  DEBIAN_FRONTEND=noninteractive apt-get update -qq >/dev/null 2>&1
  DEBIAN_FRONTEND=noninteractive apt-get install -y -qq tcpdump >/dev/null 2>&1
fi
export WINEARCH=win32 WINEPREFIX=/opt/wineprefix32
SYS="$WINEPREFIX/drive_c/windows/system32"
for f in odbc32 odbcint sqlsrv32 dbnetlib crypt32 bcrypt ncrypt secur32 sspicli schannel; do
  [ -f /opt/servers/win32dll/$f.dll ] && cp -f /opt/servers/win32dll/$f.dll "$SYS/$f.dll"
done
export WINEDLLOVERRIDES="mscoree,mshtml=;odbc32=n,odbcint=n,sqlsrv32=n,dbnetlib=n,schannel=n;msado15=n,oledb32=n,oledb32r=n,msdaps=n,msdatl3=n,msdaosp=n,sqloledb=n,msdasql=n,msdart=n"
wineserver -k 2>/dev/null; sleep 1
echo "=== tcpdump start ==="
tcpdump -i any -n -tt -s0 'tcp port 6379 or tcp port 1433' -w $LOG/cap.pcap 2>$LOG/tcpdump.err &
TP=$!
sleep 2
cd /opt/hp/Unicode || exit 9
echo "=== start GameServer $(date +%T) ==="
WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >$LOG/game.log 2>&1 &
sleep 22
kill $TP 2>/dev/null; sleep 1
echo "=== tcpdump stderr ==="
head -5 $LOG/tcpdump.err
echo "=== packets (text) ==="
tcpdump -n -tt -r $LOG/cap.pcap 2>/dev/null | head -40
echo ""
echo "=== 6379 packets only ==="
tcpdump -n -tt -r $LOG/cap.pcap 'tcp port 6379' 2>/dev/null | head -20
pkill -f "wine GameServer" 2>/dev/null
wineserver -k 2>/dev/null
cp $LOG/game.log /var/log/mtmjhl/ 2>/dev/null
cp $LOG/cap.pcap /var/log/mtmjhl/ 2>/dev/null
echo "=== DONE $(date +%T) ==="
