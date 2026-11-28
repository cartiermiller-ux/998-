#!/bin/bash
# Smoke test: start the 3 Go services under Wine, sample listening ports, dump logs, kill.
# usage: test_go.sh [seconds]   (default 25)
DUR=${1:-25}
export DISPLAY=:99
export WINEPREFIX=${WINEPREFIX:-/opt/wineprefix}
export WINEDEBUG=${WINEDEBUG:--all}
mkdir -p /tmp/mtmjhl-test /var/log/mtmjhl

echo "=== wine version: $(wine --version 2>&1) ==="
if ! xdpyinfo -display :99 >/dev/null 2>&1; then
  Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/tmp/mtmjhl-test/xvfb.log 2>&1 &
  sleep 1
fi
cd /opt/hp/login || exit 9

wine server_centre.exe >/tmp/mtmjhl-test/centre.log 2>&1 &
wine server_login.exe  >/tmp/mtmjhl-test/login.log  2>&1 &
sleep 5
wine server_hall.exe -1 >/tmp/mtmjhl-test/hall.log  2>&1 &

echo "=== waiting ${DUR}s ==="
sleep "$DUR"

echo "=== ss -lntp ==="
ss -lntp 2>/dev/null | grep -vE "State|:22 "
echo "=== listening ports only ==="
ss -lnt 2>/dev/null | awk 'NR>1{print $4}' | sed 's/.*://' | sort -n | uniq | tr '\n' ' '; echo
echo "=== processes ==="
ps aux | grep -iE "server_|wine" | grep -v grep | awk '{printf "%-8s %-8s %s\n", $2, $4, substr($0, index($0,$11), 120)}'
echo "=== logs ==="
for f in centre login hall; do
  echo "--------- $f ---------"
  if [ -f "/tmp/mtmjhl-test/$f.log" ]; then
    head -c 3000 "/tmp/mtmjhl-test/$f.log"
  fi
  echo
done
echo "=== files written by services (login dir) ==="
find /opt/hp/login -newermt '-10 minutes' -type f 2>/dev/null | grep -vE "config|\.exe|\.dll|\.bat" | head -20

wineserver -k 2>/dev/null
echo "=== DONE $(date -Is) ==="
