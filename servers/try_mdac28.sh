#!/bin/bash
# Install MDAC 2.8 via winetricks into a CLONE of the prefix (safe test)
set -u
CLONE=/opt/wineprefix-mdac
rm -rf "$CLONE"
echo "=== cloning prefix (1.4G) $(date +%T) ==="
cp -a /opt/wineprefix "$CLONE"
echo "clone done $(date +%T) size=$(du -sh $CLONE | cut -f1)"
export WINEPREFIX=$CLONE
export DISPLAY=:99
export WINEDLLOVERRIDES="mscoree,mshtml="
export WINEDEBUG=${WINEDEBUG:--all}
export HOME=/root
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/tmp/xvfb.log 2>&1 & sleep 1; fi
echo "=== winetricks list mdac verbs ==="
winetricks list-all 2>/dev/null | grep -iE "mdac|jet|sql" | head -10
echo "=== install mdac28 into clone (timeout 600) ==="
timeout 600 winetricks -q mdac28 > /tmp/mdac28.log 2>&1
echo "mdac28 rc=$? at $(date +%T)"
tail -30 /tmp/mdac28.log
echo "=== dlls after ==="
ls -la "$CLONE/drive_c/windows/syswow64/msdart.dll" "$CLONE/drive_c/windows/syswow64/sqloledb.dll" "$CLONE/drive_c/windows/syswow64/msado15.dll" 2>&1
wineserver -k 2>/dev/null
echo "=== DONE $(date +%T) ==="
