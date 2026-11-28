#!/bin/bash
# Trace 3: +relay,+module, 22s; save to host; find caller of CoCreateInstance for the missing CLSID
set -u
export DISPLAY=:99
export WINEARCH=win32
export WINEPREFIX=/opt/servers/wineprefix32
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n"
T=/var/log/mtmjhl/trace3.log
rm -f "$T"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/tmp/xvfb.log 2>&1 & sleep 1; fi
cd /opt/hp/Unicode || exit 9
echo "=== trace3 start $(date +%T) ==="
WINEDEBUG=+relay,+module timeout 22 wine GameServer.exe /ServerID:470 >"$T" 2>&1
echo "=== size $(du -sh $T | cut -f1) $(date +%T) ==="
N=$(LC_ALL=C grep -a -n -i "6c736db1" "$T" | head -1 | cut -d: -f1)
echo "=== first CLSID mention line: ${N:-none} ==="
if [ -n "${N:-}" ]; then
  S=$((N-120)); [ $S -lt 1 ] && S=1
  echo "=== 120 lines before ==="
  sed -n "${S},$((N+3))p" "$T" | cut -c1-210
fi
echo
echo "=== module load bases (KernelEngine etc) ==="
LC_ALL=C grep -a -E "Loaded.*(KernelEngine|GameServer|ModuleManager|GameService|ServiceCore|msado15|oledb32|sqloledb|msdasql|msdaps)" "$T" | head -20 | cut -c1-200
echo "=== CoCreateInstance calls with caller ret ==="
LC_ALL=C grep -a -E "Call.*(CoCreateInstance|CoGetClassObject)" "$T" | head -30 | cut -c1-200
wineserver -k 2>/dev/null
echo "=== TRACE3_DONE $(date +%T) ==="
