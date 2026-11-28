#!/bin/bash
# create/update wine prefix in a host-mounted dir (fast for repeated tests)
set -u
export DISPLAY=:99
export WINEPREFIX=/opt/wineprefix
export WINEDLLOVERRIDES="mscoree,mshtml="
export WINEDEBUG=${WINEDEBUG:--all}
Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/tmp/xvfb.log 2>&1 &
sleep 1
echo "=== wine $(wine --version) at $(date +%T) ==="
echo "prefix contents before: $(ls /opt/wineprefix 2>/dev/null | tr '\n' ' ')"
if [ ! -f /opt/wineprefix/system.reg ]; then
  echo "=== wineboot -u (timeout 240) $(date +%T) ==="
  timeout 240 wineboot -u 2>&1 | tail -20
  echo "wineboot rc=${PIPESTATUS[0]} at $(date +%T)"
else
  echo "=== prefix exists, wineboot -u quickly ==="
  timeout 120 wineboot -u 2>&1 | tail -5
fi
wineserver -w 2>/dev/null
echo "=== wine cmd /c ver ==="
timeout 120 wine cmd /c ver 2>&1 | tail -3
echo "=== prefix files ==="
ls -la /opt/wineprefix | head -8
echo "=== INIT_DONE $(date +%T) ==="
