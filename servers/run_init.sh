#!/bin/bash
# create/modify persistent wine prefix under /www/docker/mtmjhl/servers/wineprefix
mkdir -p /www/docker/mtmjhl/servers/wineprefix
docker run --rm --name mtmjhl-wine-init --network mtmjhl-net \
  -v /www/docker/mtmjhl/servers/wineprefix:/opt/wineprefix \
  -v /www/docker/mtmjhl/servers:/opt/servers \
  --entrypoint bash mtmjhl-servers:latest /opt/servers/init_prefix_runtime.sh 2>&1
echo "RUN_INIT_EXIT=$?"
