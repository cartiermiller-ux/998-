#!/bin/bash
# Trace which caller creates CLSID {6C736DB1...} and what DLL/handler is involved
set -u
export DISPLAY=:99
export WINEARCH=win32
export WINEPREFIX=/opt/servers/wineprefix32
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n"
LOG=/tmp/tr; rm -rf "$LOG"; mkdir -p "$LOG"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 & sleep 1; fi
cd /opt/hp/Unicode || exit 9
echo "=== relay trace start $(date +%T) ==="
WINEDEBUG=+relay timeout 15 wine GameServer.exe /ServerID:470 >"$LOG/trace.log" 2>&1
echo "=== trace size: $(du -sh $LOG/trace.log | cut -f1) ==="
echo "=== lines mentioning the CLSID ==="
LC_ALL=C grep -a -n -i "6c736db1" "$LOG/trace.log" | head -5
echo
echo "=== context around first occurrence (relay callers) ==="
FIRST=$(LC_ALL=C grep -a -n -i "6c736db1" "$LOG/trace.log" | head -1 | cut -d: -f1)
if [ -n "${FIRST:-}" ]; then
  START=$((FIRST-40)); [ $START -lt 1 ] && START=1
  sed -n "${START},$((FIRST+15))p" "$LOG/trace.log" | cut -c1-220
fi
echo
echo "=== apartment_getclassobject context ==="
AG=$(LC_ALL=C grep -a -n "apartment_getclassobject" "$LOG/trace.log" | head -1 | cut -d: -f1)
if [ -n "${AG:-}" ]; then
  START=$((AG-25)); [ $START -lt 1 ] && START=1
  sed -n "${START},$((AG+10))p" "$LOG/trace.log" | cut -c1-220
fi
wineserver -k 2>/dev/null
echo "=== TRACE_DONE $(date +%T) ==="
