#!/bin/bash
docker run --rm --name mtmjhl-gsdiag2 --network mtmjhl-net \
  -v /www/docker/mtmjhl/servers:/opt/servers \
  -v /www/docker/mtmjhl/servers/wineprefix32:/opt/wineprefix32 \
  -v /www/docker/mtmjhl/servers/hp:/opt/hp \
  -v /www/docker/mtmjhl/log/servers:/var/log/mtmjhl \
  --entrypoint bash mtmjhl-servers:latest /opt/servers/gsdiag2.sh 2>&1 | tail -70
echo "GSDIAG2_EXIT=$?"
