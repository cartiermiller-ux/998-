#!/bin/bash
# Full mdac28 test in a cloned prefix: install winetricks mdac28, then run GameServer /ServerID:470
set -u
export HOME=/root
export DISPLAY=:99
export WINEDEBUG=${WINEDEBUG:--all}
CLONE=/opt/wineprefix-mdac
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/tmp/xvfb.log 2>&1 & sleep 1; fi
echo "=== clone prefix $(date +%T) ==="
rm -rf "$CLONE"
cp -a /opt/wineprefix "$CLONE"
echo "clone done $(date +%T) $(du -sh $CLONE 2>/dev/null | cut -f1)"
export WINEPREFIX=$CLONE
export WINEDLLOVERRIDES="mscoree,mshtml="
echo "=== winetricks mdac28 $(date +%T) ==="
timeout 600 winetricks -q mdac28 2>&1 | tail -60
RC=$?
echo "mdac28 rc=$RC at $(date +%T)"
echo "=== dll check in clone ==="
ls -la "$CLONE/drive_c/windows/syswow64/msado15.dll" "$CLONE/drive_c/windows/syswow64/sqloledb.dll" "$CLONE/drive_c/windows/syswow64/msdart.dll" 2>&1
echo "=== test GameServer in clone $(date +%T) ==="
cd /opt/hp/Unicode || exit 9
WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >/tmp/gs_mdac.log 2>&1 &
sleep 22
echo "--- ss ---"
ss -lnt | grep -E ":100[0-9][0-9]|:184" || echo "no game port"
echo "--- ps ---"
ps aux | grep -iE "GameServer|\.exe" | grep -v grep | awk '{printf "pid=%s rss=%s pcpu=%s %s\n",$2,$6,$3,substr($0,index($0,$11),60)}' | head -12
echo "--- errors ---"
grep -aE "err:|oledb|Provider|provider|SQL" /tmp/gs_mdac.log | tail -25
echo "--- new files ---"
find /opt/hp/Unicode -maxdepth 2 -newermt '-3 minutes' -type f 2>/dev/null | head -10
cp /tmp/gs_mdac.log /var/log/mtmjhl/gs_mdac28.log 2>/dev/null
wineserver -k 2>/dev/null
echo "=== MDAC28_TEST_DONE $(date +%T) ==="
