#!/bin/bash
# Build-time: create wine prefix headless + install VC++ 2015-2022 runtime (x86+x64)
set -x
export DISPLAY=:99
Xvfb :99 -screen 0 1024x768x24 -nolisten tcp &
XPID=$!
sleep 2

wineboot -u
sleep 3
wineserver -w || true
wine --version

# primary: winetricks vcrun2022 (downloads MS VC_redist x86+x64 and runs /quiet under wine)
winetricks -q -f vcrun2022 || echo "WINETRICKS_VCRUN2022_FAILED"

wineserver -w || true
ls -la "$WINEPREFIX/drive_c/windows/system32/msvcp140.dll" 2>/dev/null || echo "x64 msvcp140 MISSING"
ls -la "$WINEPREFIX/drive_c/windows/syswow64/msvcp140.dll" 2>/dev/null || echo "x86 msvcp140 MISSING"
ls -la "$WINEPREFIX/drive_c/windows/syswow64/mfc140u.dll" 2>/dev/null || echo "x86 mfc140u MISSING"

wineserver -k || true
kill $XPID 2>/dev/null || true
exit 0
