#!/bin/bash
# Argument-passing verification + MDAC integrity + load failure details (original prefix)
set -u
export DISPLAY=:99
export WINEPREFIX=/opt/wineprefix
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15,oledb32,oledb32r,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n"
export WINEDEBUG=${WINEDEBUG:--all}
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/tmp/xvfb.log 2>&1 & sleep 1; fi
SYSWOW=/opt/wineprefix/drive_c/windows/syswow64
OLDIR="/opt/wineprefix/drive_c/Program Files (x86)/Common Files/System/OLE DB"
ADODIR="/opt/wineprefix/drive_c/Program Files (x86)/Common Files/System/ADO"
echo "=== A) mdac dll integrity ==="
for f in msado15.dll oledb32.dll msdaps.dll msdatl3.dll msdaosp.dll sqloledb.dll msdart.dll dbnetlib.dll; do
  o=$(md5sum "/opt/servers/oledb/$f" 2>/dev/null | cut -d' ' -f1)
  i=$(md5sum "$SYSWOW/$f" 2>/dev/null | cut -d' ' -f1)
  [ "$o" = "$i" ] && echo "OK   syswow64/$f" || echo "DIFF syswow64/$f orig=$o inst=$i"
done
echo "--- OLE DB dir ---"; md5sum "$OLDIR"/* 2>/dev/null; ls -la "$OLDIR"
echo "--- ADO dir ---"; md5sum "$ADODIR"/* 2>/dev/null
echo
echo "=== B) argument passing ==="
cd /opt/hp/Unicode
wine cmd /c "echo ARGS=%1" >/tmp/argtest.log 2>&1; cat /tmp/argtest.log
printf '@echo off\r\nstart /wait GameServer.exe /ServerID:470\r\n' > /opt/hp/Unicode/run470.bat
wine cmd /c run470.bat >/tmp/gs_bat.log 2>&1 &
sleep 15
ss -lnt | grep -E ":100[0-9][0-9]" && echo "GAME_PORT_LISTENING_VIA_BAT" || echo "no game port via bat"
ps aux | grep -i "GameServer.exe" | grep -v grep | awk '{printf "pid=%s rss=%s\n",$2,$6}'
tail -8 /tmp/gs_bat.log
wineserver -k 2>/dev/null
echo
echo "=== C) +module trace: why oledb32 fails ==="
WINEDEBUG=+module wine 'C:\windows\syswow64\regsvr32.exe' /s 'C:\Program Files (x86)\Common Files\System\OLE DB\oledb32.dll' >/tmp/mod.log 2>&1
echo "regsvr rc=$?"
grep -aE "Failed to load module|status=c0000" /tmp/mod.log | head -10
echo "--- imports attempted before failure ---"
grep -a "LdrLoadDll\|load_dll" /tmp/mod.log | tail -25
echo "=== DONE $(date +%T) ==="
