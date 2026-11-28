#!/bin/bash
# Start the 3 Go services under Wine (prefix must already exist), sample ports+logs.
set -u
export DISPLAY=:99
export WINEPREFIX=/opt/wineprefix
export WINEDLLOVERRIDES="mscoree,mshtml="
export WINEDEBUG=${WINEDEBUG:--all}
LOG=/tmp/mtmjhl-test; mkdir -p "$LOG"
DUR=${1:-15}

if ! xdpyinfo -display :99 >/dev/null 2>&1; then
  Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 &
  sleep 1
fi
echo "wine: $(wine --version) prefix: $(ls /opt/wineprefix | tr '\n' ' ')"
echo "=== start services $(date +%T) ==="
cd /opt/hp/login || exit 9
wine server_centre.exe >"$LOG/centre.log" 2>&1 &
sleep 2
wine server_login.exe  >"$LOG/login.log"  2>&1 &
sleep 2
wine server_hall.exe -1 >"$LOG/hall.log"  2>&1 &
echo "=== sleep ${DUR}s ==="
sleep "$DUR"

echo "=== ss -lntp ==="
ss -lntp 2>/dev/null
echo "=== listening port list ==="
ss -lnt 2>/dev/null | awk 'NR>1{print $4}' | sed 's/.*://' | sort -n | uniq | tr '\n' ' '; echo
echo "=== ps rss ==="
ps aux | grep -iE "\.exe|wine" | grep -v grep | awk '{printf "pid=%s rss=%skB pcpu=%s cmd=%s\n", $2, $6, $3, substr($0, index($0,$11), 80)}'
for f in centre login hall; do
  echo "--------- $f.log (stdout/stderr) ---------"
  cat "$LOG/$f.log" 2>/dev/null | head -50
done
echo "=== log dir / errlog dir ==="
ls -la /opt/hp/login/log /opt/hp/login/errlog 2>/dev/null | head -30
echo "=== newest files under login ==="
find /opt/hp/login -newermt '-10 minutes' -type f 2>/dev/null | grep -vE "\.exe$|\.dll$" | head -30
echo "=== killing ==="
wineserver -k 2>/dev/null
echo "=== DONE $(date +%T) ==="
