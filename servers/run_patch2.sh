#!/bin/bash
echo "=== compose container status ==="
docker ps -a --format "{{.Names}}|{{.Status}}|{{.Ports}}" | grep -E "mtmjhl-servers" || echo "no mtmjhl-servers container"
echo "=== compose project ==="
cd /www/docker/mtmjhl && docker compose ps 2>&1 | head -10
echo "=== host ss 18400/18420 ==="
ss -lnt | grep -E ":(18400|18420)\b" || echo "NOT LISTENING"
echo
echo "=== run patched GameServer test ==="
docker run --rm --name mtmjhl-gsp --network mtmjhl-net \
  -v /www/docker/mtmjhl/servers:/opt/servers \
  -v /www/docker/mtmjhl/servers/wineprefix:/opt/wineprefix \
  -v /www/docker/mtmjhl/servers/wineprefix32:/opt/wineprefix32 \
  -v /www/docker/mtmjhl/servers/hp:/opt/hp \
  -v /www/docker/mtmjhl/log/servers:/var/log/mtmjhl \
  --entrypoint bash mtmjhl-servers:latest /opt/servers/patch2.sh 2>&1
echo "GSP_EXIT=$?"
