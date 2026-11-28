#!/bin/bash
# Re-initialize the win64 wine prefix (it got corrupted by concurrent wineservers during debugging)
set -u
export HOME=/root
export DISPLAY=:99
export WINEARCH=win64
export WINEPREFIX=/opt/wineprefix
export WINEDLLOVERRIDES="mscoree,mshtml="
export WINEDEBUG=${WINEDEBUG:--all}
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/tmp/xvfb.log 2>&1 & sleep 1; fi
echo "=== backup old prefix ==="
mv /opt/wineprefix /opt/wineprefix.broken.$(date +%s) 2>/dev/null || true
mkdir -p /opt/wineprefix
echo "=== wineboot win64 $(date +%T) ==="
timeout 300 wineboot -u 2>&1 | tail -8
echo "wineboot rc=$?"
wineserver -w 2>/dev/null
wineserver -k 2>/dev/null; sleep 1
echo "=== sanity: wine cmd /c ver ==="
timeout 120 wine cmd /c ver 2>&1 | tail -3
echo "=== vcrun2022 (optional, for any 32-bit tooling) $(date +%T) ==="
timeout 600 winetricks -q vcrun2022 2>&1 | tail -6
wineserver -w 2>/dev/null
wineserver -k 2>/dev/null; sleep 1
echo "=== prefix size: $(du -sh /opt/wineprefix | cut -f1) ==="
echo "=== cleanup old broken prefixes ==="
rm -rf /opt/wineprefix.broken.* 2>/dev/null
echo "=== GOPREFIX_REINIT_DONE $(date +%T) ==="
