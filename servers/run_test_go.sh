#!/bin/bash
# run the 3-Go-service smoke test using persistent prefix
docker run --rm --name mtmjhl-wine-test --network mtmjhl-net \
  -v /www/docker/mtmjhl/servers/wineprefix:/opt/wineprefix \
  -v /www/docker/mtmjhl/servers:/opt/servers \
  -v /www/docker/mtmjhl/servers/hp:/opt/hp \
  --entrypoint bash mtmjhl-servers:latest /opt/servers/test_go2.sh "$@" 2>&1 | tail -150
echo "RUN_TEST_EXIT=$?"
