#!/bin/bash
# Create a dedicated WIN32 wine prefix for GameServer: vcrun2022 + mdac28, then test /ServerID:470
set -u
export HOME=/root
export DISPLAY=:99
export WINEDEBUG=${WINEDEBUG:--all}
export WINEDLLOVERRIDES="mscoree,mshtml="
export WINEARCH=win32
P32=/opt/servers/wineprefix32
export WINEPREFIX=$P32
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/tmp/xvfb.log 2>&1 & sleep 1; fi

echo "=== create win32 prefix $(date +%T) ==="
rm -rf "$P32"
timeout 300 wineboot -u 2>&1 | tail -6
echo "wineboot rc=$?"
wineserver -w 2>/dev/null
wineserver -k 2>/dev/null; sleep 1
wine cmd /c ver 2>&1 | tail -2

echo "=== vcrun2022 $(date +%T) ==="
timeout 600 winetricks -q vcrun2022 2>&1 | tail -25
echo "vcrun rc=$?"
wineserver -w 2>/dev/null

echo "=== mdac28 $(date +%T) ==="
timeout 600 winetricks -q mdac28 2>&1 | tail -50
echo "mdac28 rc=$?"
wineserver -w 2>/dev/null
wineserver -k 2>/dev/null; sleep 1

echo "=== dll check ==="
ls -la "$P32/drive_c/windows/system32/msado15.dll" "$P32/drive_c/windows/system32/sqloledb.dll" \
       "$P32/drive_c/windows/system32/oledb32.dll" "$P32/drive_c/windows/system32/msdart.dll" \
       "$P32/drive_c/windows/system32/mfc140u.dll" 2>&1
echo "=== prefix size $(du -sh $P32 | cut -f1) ==="

echo "=== test GameServer /ServerID:470 $(date +%T) ==="
cd /opt/hp/Unicode || exit 9
WINEDEBUG=err+fixme wine GameServer.exe /ServerID:470 >/tmp/gs32.log 2>&1 &
sleep 22
echo "--- ss game ports ---"
ss -lnt | grep -E ":100[0-9][0-9]|:184" || echo "no game port"
echo "--- processes ---"
ps aux | grep -iE "GameServer|\.exe" | grep -v grep | awk '{printf "pid=%s rss=%s pcpu=%s %s\n",$2,$6,$3,substr($0,index($0,$11),70)}' | head -12
echo "--- errors ---"
grep -aE "err:|oledb|Provider|provider|SQL|TDS|db" /tmp/gs32.log | tail -30
echo "--- new files ---"
find /opt/hp/Unicode -maxdepth 2 -newermt '-3 minutes' -type f 2>/dev/null | head -10
cp /tmp/gs32.log /var/log/mtmjhl/gs_win32.log 2>/dev/null
wineserver -k 2>/dev/null
echo "=== W32_DONE $(date +%T) ==="
