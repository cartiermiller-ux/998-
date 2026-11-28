#!/bin/bash
# kill any running wine test container using the prefixes, then run clean test
for c in mtmjhl-sslfix mtmjhl-try mtmjhl-enum mtmjhl-w32fix mtmjhl-game2 mtmjhl-all; do
  docker rm -f "$c" 2>/dev/null && echo "removed $c"
done
sleep 1
mkdir -p /www/docker/mtmjhl/log/servers
docker run --rm --name mtmjhl-clean --network mtmjhl-net \
  -v /www/docker/mtmjhl/servers:/opt/servers \
  -v /www/docker/mtmjhl/servers/hp:/opt/hp \
  -v /www/docker/mtmjhl/log/servers:/var/log/mtmjhl \
  --entrypoint bash mtmjhl-servers:latest /opt/servers/clean_sslfix.sh 2>&1
echo "CLEAN_EXIT=$?"
