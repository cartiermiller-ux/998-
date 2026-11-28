#!/bin/bash
# wrapper: run test_go3.sh in container with persistent prefix + host log mount
mkdir -p /www/docker/mtmjhl/log/servers
docker run --rm --name mtmjhl-wine-test --network mtmjhl-net \
  -v /www/docker/mtmjhl/servers/wineprefix:/opt/wineprefix \
  -v /www/docker/mtmjhl/servers:/opt/servers \
  -v /www/docker/mtmjhl/servers/hp:/opt/hp \
  -v /www/docker/mtmjhl/log/servers:/var/log/mtmjhl \
  --entrypoint bash mtmjhl-servers:latest /opt/servers/test_go3.sh "$@" 2>&1
echo "RUN_TEST3_EXIT=$?"
