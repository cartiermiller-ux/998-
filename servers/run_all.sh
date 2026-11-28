#!/bin/bash
docker run --rm --name mtmjhl-all --network mtmjhl-net \
  -v /www/docker/mtmjhl/servers:/opt/servers \
  -v /www/docker/mtmjhl/servers/hp:/opt/hp \
  -v /www/docker/mtmjhl/log/servers:/var/log/mtmjhl \
  --entrypoint bash mtmjhl-servers:latest /opt/servers/test_all.sh "$1" 2>&1
echo "ALL_EXIT=$?"
