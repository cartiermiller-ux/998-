#!/bin/bash
# Debug wine init hang: try WINEDLLOVERRIDES=mscoree,mshtml= (no mono/gecko)
export DISPLAY=:99
export WINEPREFIX=/opt/wineprefix
export WINEDEBUG=${WINEDEBUG:--all}

Xvfb :99 -screen 0 1024x768x24 -nolisten tcp > /tmp/xvfb.log 2>&1 &
sleep 1
echo "=== Xvfb procs ==="
ps aux | grep -E "Xvfb" | grep -v grep
echo "=== reset prefix ==="
rm -rf /opt/wineprefix
echo "=== wineboot -u with overrides, timeout 150 ==="
date +%T
WINEDLLOVERRIDES="mscoree,mshtml=" timeout 150 wineboot -u 2>&1 | tail -25
echo "wineboot rc=${PIPESTATUS[0]} at $(date +%T)"
ls -la /opt/wineprefix | head -8
echo "=== wine cmd /c ver with overrides, timeout 90 ==="
WINEDLLOVERRIDES="mscoree,mshtml=" timeout 90 wine cmd /c ver 2>&1 | tail -8
echo "winecmd rc=${PIPESTATUS[0]} at $(date +%T)"
echo "=== wine cmd /c ver WITHOUT overrides, timeout 60 ==="
timeout 60 wine cmd /c ver 2>&1 | tail -5
echo "winecmd2 rc=${PIPESTATUS[0]} at $(date +%T)"
echo "=== wine/server processes at this point ==="
ps aux | grep -iE "wine|\.exe" | grep -v grep | awk '{print $2, $3, $10, substr($0, index($0,$11), 80)}'
echo "=== ss ==="
ss -lnt
echo "=== xvfb still alive? ==="
ps aux | grep Xvfb | grep -v grep | wc -l
wineserver -k 2>/dev/null
echo "=== DONE $(date +%T) ==="
