#!/bin/bash
for c in mtmjhl-clean mtmjhl-sslfix mtmjhl-try mtmjhl-enum; do docker rm -f "$c" 2>/dev/null; done
sleep 1
docker run --rm --name mtmjhl-fin --network mtmjhl-net \
  -v /www/docker/mtmjhl/servers:/opt/servers \
  -v /www/docker/mtmjhl/servers/hp:/opt/hp \
  -v /www/docker/mtmjhl/log/servers:/var/log/mtmjhl \
  --entrypoint bash mtmjhl-servers:latest /opt/servers/final_test.sh 2>&1
echo "FIN_EXIT=$?"
