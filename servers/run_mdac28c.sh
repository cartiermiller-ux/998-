#!/bin/bash
mkdir -p /www/docker/mtmjhl/log/servers
docker run --rm --name mtmjhl-mdac28c \
  -v /www/docker/mtmjhl/servers/wineprefix:/opt/wineprefix \
  -v /www/docker/mtmjhl/servers:/opt/servers \
  -v /www/docker/mtmjhl/servers/hp:/opt/hp \
  -v /www/docker/mtmjhl/log/servers:/var/log/mtmjhl \
  --entrypoint bash mtmjhl-servers:latest /opt/servers/mdac28_test.sh 2>&1
echo "MDAC28C_EXIT=$?"
