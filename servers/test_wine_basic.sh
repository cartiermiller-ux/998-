#!/bin/bash
# quick interactive-ish test of wine in the built image, prints everything
set -x
export DISPLAY=:99
export WINEPREFIX=/opt/wineprefix
export WINEDEBUG=${WINEDEBUG:--all}
Xvfb :99 -screen 0 1024x768x24 -nolisten tcp &
sleep 1
ls -la /opt/wineprefix 2>/dev/null | head -5
echo "=== wine --version ==="
wine --version
echo "=== wine cmd (first run: creates prefix, 180s timeout) ==="
timeout 180 wine cmd /c ve
echo "wine cmd rc=$?"
echo "=== prefix state ==="
ls -la /opt/wineprefix | head -10
echo "=== try Go service: server_login.exe, 30s ==="
cd /opt/hp/login && timeout 30 wine server_login.exe 2>&1 | head -50
echo "server_login rc=$?"
echo "=== ss ==="
ss -lnt 2>/dev/null | head -20
wineserver -k 2>/dev/null
echo "=== END ==="
