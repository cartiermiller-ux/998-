#!/bin/bash
# Rebuild image with fixed entrypoint, clean stale docker-proxy, start compose servers
set -x
cd /www/docker/mtmjhl/servers || exit 1
echo "=== build $(date +%T) ==="
docker build -t mtmjhl-servers:latest . > /www/docker/mtmjhl/servers/build3.log 2>&1
echo "BUILD_EXIT=$?"
tail -6 /www/docker/mtmjhl/servers/build3.log
echo "=== kill stale docker-proxy for mtmjhl server ports ==="
for pid in $(ps -eo pid,args | grep '[d]ocker-proxy' | grep -E 'host-port (18400|18420|105[0-9][0-9]|100[0-9][0-9]) ' | awk '{print $1}'); do
  kill -9 "$pid" 2>/dev/null && echo "killed proxy $pid"
done
sleep 2
ss -lnt | grep -E ':(18400|18420)\b' && echo "STILL_BLOCKED" || echo "ports_free"
echo "=== compose up --no-deps servers $(date +%T) ==="
cd /www/docker/mtmjhl || exit 1
docker compose up -d --no-deps servers 2>&1 | tail -10
sleep 20
echo "=== compose ps ==="
docker compose ps
echo "=== inspect ==="
docker inspect -f '{{.Name}} state={{.State.Status}} ip={{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' mtmjhl-servers 2>/dev/null
echo "=== container ss ==="
docker exec mtmjhl-servers ss -lnt 2>/dev/null || echo "exec failed"
echo "=== host ss mapped ports ==="
ss -lnt | grep -E ':(18400|18420|8410|8411|8550|8421|8810)\b' | sort -u
echo "=== logs tail ==="
docker compose logs --tail=25 servers 2>&1 | tail -25
echo "=== centre registration ==="
grep -a "大厅服注册成功" /www/docker/mtmjhl/log/servers/*.log 2>/dev/null | tail -3
echo "=== log files ==="
ls -la /www/docker/mtmjhl/log/servers/ 2>/dev/null | head -12
echo "=== mem ==="
free -m | head -2
echo "=== DEPLOY_DONE $(date +%T) ==="
