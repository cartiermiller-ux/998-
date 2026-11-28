#!/bin/bash
# Install VC++ 2015-2022 runtime into the persistent wine prefix (mfc140u/msvcp140/vcruntime140)
set -u
export DISPLAY=:99
export WINEPREFIX=/opt/wineprefix
export WINEDLLOVERRIDES="mscoree,mshtml="
export WINEDEBUG=${WINEDEBUG:--all}
Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/tmp/xvfb.log 2>&1 &
sleep 1
echo "=== winetricks vcrun2022 start $(date +%T) ==="
winetricks -q vcrun2022
echo "winetricks rc=$? at $(date +%T)"
wineserver -w 2>/dev/null
echo "=== verify dlls ==="
ls -la /opt/wineprefix/drive_c/windows/system32/msvcp140.dll /opt/wineprefix/drive_c/windows/system32/mfc140u.dll 2>&1
ls -la /opt/wineprefix/drive_c/windows/syswow64/msvcp140.dll /opt/wineprefix/drive_c/windows/syswow64/mfc140u.dll /opt/wineprefix/drive_c/windows/syswow64/vcruntime140.dll 2>&1
echo "=== DONE $(date +%T) ==="
