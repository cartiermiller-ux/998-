#!/bin/bash
cd /www/docker/mtmjhl || exit 1
echo "=== compose servers section ==="
awk '/^  servers:/{f=1} f' docker-compose.yml | head -80
echo
echo "=== cleanup temp test containers ==="
docker ps -aq | while read -r id; do
  n=$(docker inspect -f '{{.Name}}' "$id" 2>/dev/null | tr -d '/')
  case "$n" in
    mtmjhl-wine*|mtmjhl-game*|mtmjhl-ole*|mtmjhl-mdac28*) docker rm -f "$id" >/dev/null 2>&1 && echo "removed $n";;
  esac
done
echo "=== compose up -d servers ==="
docker compose up -d servers 2>&1 | tail -15
echo "=== sleep 15 ==="
sleep 15
echo "=== docker compose ps ==="
docker compose ps
echo
echo "=== container ip/status ==="
docker inspect -f '{{.Name}} state={{.State.Status}} ip={{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' mtmjhl-servers 2>/dev/null
echo "=== container ss -lnt ==="
docker exec mtmjhl-servers ss -lnt 2>/dev/null
echo "=== host ss (mapped ports) ==="
ss -lnt | grep -E ":(18400|18420|8410|8411|8550|8421|8810|8400|1000[0-9]|105[0-9][0-9])\b" || echo "no matching host listeners"
echo
echo "=== compose logs tail 50 ==="
docker compose logs --tail=50 servers 2>&1 | tail -50
echo
echo "=== centre registration log ==="
grep -a "大厅服注册成功" /www/docker/mtmjhl/log/servers/*.log 2>/dev/null | tail -3
echo "=== log files ==="
ls -la /www/docker/mtmjhl/log/servers/ 2>/dev/null | head -12
echo "=== mem ==="
free -m | head -2
echo "=== DONE $(date +%T) ==="
