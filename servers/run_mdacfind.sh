#!/bin/bash
docker run --rm --name mtmjhl-mdacfind --network mtmjhl-net \
  -v /www/docker/mtmjhl/servers:/opt/servers \
  -v /www/docker/mtmjhl/servers/wineprefix32:/opt/wineprefix32 \
  --entrypoint bash mtmjhl-servers:latest /opt/servers/mdacfind.sh 2>&1 | tail -60
echo "MDACFIND_EXIT=$?"
