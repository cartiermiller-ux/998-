#!/bin/bash
docker run --rm --name mtmjhl-findp --network mtmjhl-net \
  -v /www/docker/mtmjhl/servers:/opt/servers \
  -v /www/docker/mtmjhl/servers/wineprefix32:/opt/wineprefix32 \
  --entrypoint bash mtmjhl-servers:latest /opt/servers/find_provider.sh 2>&1 | tail -60
echo "FINDP_EXIT=$?"
