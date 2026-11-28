#!/bin/bash
# Trace 2: capture relay to host-mounted log, then extract the CoCreateInstance caller chain
set -u
export DISPLAY=:99
export WINEARCH=win32
export WINEPREFIX=/opt/servers/wineprefix32
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n"
T=/var/log/mtmjhl/trace2.log
rm -f "$T"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/tmp/xvfb.log 2>&1 & sleep 1; fi
cd /opt/hp/Unicode || exit 9
echo "=== trace start $(date +%T) ==="
WINEDEBUG=+relay timeout 10 wine GameServer.exe /ServerID:470 >"$T" 2>&1
echo "=== trace size $(du -sh $T | cut -f1) $(date +%T) ==="
N=$(LC_ALL=C grep -a -n -i "6c736db1" "$T" | head -1 | cut -d: -f1)
echo "=== first CLSID mention at line: ${N:-none} ==="
if [ -n "${N:-}" ]; then
  S=$((N-80)); [ $S -lt 1 ] && S=1
  echo "=== 80 lines before CLSID lookup ==="
  sed -n "${S},$((N+5))p" "$T" | cut -c1-200
fi
echo
echo "=== all CoCreateInstance/CoGetClassObject calls (first 20) ==="
LC_ALL=C grep -a -n -E "CoCreateInstance|CoGetClassObject|CLSIDFromProgID|CoInitializeEx" "$T" | head -20 | cut -c1-200
wineserver -k 2>/dev/null
echo "=== TRACE2_DONE $(date +%T) ==="
