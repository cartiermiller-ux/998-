#!/bin/bash
docker run --rm --name mtmjhl-trace --network mtmjhl-net \
  -v /www/docker/mtmjhl/servers:/opt/servers \
  -v /www/docker/mtmjhl/servers/wineprefix32:/opt/wineprefix32 \
  -v /www/docker/mtmjhl/servers/hp:/opt/hp \
  --entrypoint bash mtmjhl-servers:latest /opt/servers/trace_clsid.sh 2>&1
echo "TRACE_EXIT=$?"
