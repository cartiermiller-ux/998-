#!/bin/bash
# Focused smoke test: ss port evidence + rss + startup log lines, evidence saved to host log dir.
set -u
export DISPLAY=:99
export WINEPREFIX=/opt/wineprefix
export WINEDLLOVERRIDES="mscoree,mshtml="
export WINEDEBUG=${WINEDEBUG:--all}
LOG=/tmp/mtmjhl-test; mkdir -p "$LOG" /var/log/mtmjhl
DUR=${1:-18}
if ! xdpyinfo -display :99 >/dev/null 2>&1; then
  Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >"$LOG/xvfb.log" 2>&1 &
  sleep 1
fi
echo "wine: $(wine --version)"
cd /opt/hp/login || exit 9
echo "=== start $(date +%T) ==="
wine server_centre.exe >"$LOG/centre.log" 2>&1 &
sleep 2
wine server_login.exe  >"$LOG/login.log"  2>&1 &
sleep 2
wine server_hall.exe -1 >"$LOG/hall.log"  2>&1 &
sleep "$DUR"
echo
echo "=== ss -lntp (KEY EVIDENCE) ==="
ss -lntp 2>/dev/null
echo
echo "=== listening ports sorted ==="
ss -lnt 2>/dev/null | awk 'NR>1{split($4,a,":"); print a[length(a)]}' | sort -n | uniq | tr '\n' ' '; echo
echo
echo "=== wine process rss (KEY EVIDENCE) ==="
ps aux | grep -iE "\.exe|wine" | grep -v grep | awk '{printf "pid=%-7s rss=%-8s pcpu=%-5s %s\n", $2, $6, $3, substr($0, index($0,$11), 70)}'
echo
echo "=== startup / listen log lines (grep) ==="
for f in centre login hall; do
  echo "--- $f ---"
  grep -aE "监听|启动|注册|连接协调|失败|error|Error|panic|PONG|login server" "$LOG/$f.log" | head -15
done
echo
echo "=== errlog files (new) ==="
find /opt/hp/login/errlog -newermt '-5 minutes' -type f 2>/dev/null | head
echo
# persist evidence
cp "$LOG"/*.log /var/log/mtmjhl/ 2>/dev/null
ss -lntp > /var/log/mtmjhl/ss-wine-test.txt 2>&1
ps aux | grep -iE "\.exe" | grep -v grep > /var/log/mtmjhl/ps-wine-test.txt 2>&1
echo "=== killing ==="
wineserver -k 2>/dev/null
sleep 1
echo "=== DONE $(date +%T) ==="
