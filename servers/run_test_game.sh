#!/bin/bash
# wrapper: test one GameServer instance
mkdir -p /www/docker/mtmjhl/log/servers
docker run --rm --name "mtmjhl-wine-game$1" --network mtmjhl-net \
  -v /www/docker/mtmjhl/servers/wineprefix:/opt/wineprefix \
  -v /www/docker/mtmjhl/servers:/opt/servers \
  -v /www/docker/mtmjhl/servers/hp:/opt/hp \
  -v /www/docker/mtmjhl/log/servers:/var/log/mtmjhl \
  --entrypoint bash mtmjhl-servers:latest /opt/servers/test_game.sh "$1" 2>&1
echo "RUN_GAME_EXIT=$?"
