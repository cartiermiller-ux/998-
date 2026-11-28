#!/bin/bash
docker run --rm --name mtmjhl-w32fix --network mtmjhl-net \
  -v /www/docker/mtmjhl/servers:/opt/servers \
  -v /www/docker/mtmjhl/servers/hp:/opt/hp \
  -v /www/docker/mtmjhl/log/servers:/var/log/mtmjhl \
  --entrypoint bash mtmjhl-servers:latest /opt/servers/w32_fix.sh 2>&1
echo "W32FIX_EXIT=$?"
