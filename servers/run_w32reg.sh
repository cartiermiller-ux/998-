#!/bin/bash
docker run --rm --name mtmjhl-w32reg --network mtmjhl-net \
  -v /www/docker/mtmjhl/servers:/opt/servers \
  -v /www/docker/mtmjhl/servers/hp:/opt/hp \
  -v /www/docker/mtmjhl/log/servers:/var/log/mtmjhl \
  --entrypoint bash mtmjhl-servers:latest /opt/servers/w32_register.sh 2>&1
echo "W32REG_EXIT=$?"
