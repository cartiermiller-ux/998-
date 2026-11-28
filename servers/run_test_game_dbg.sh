#!/bin/bash
docker run --rm --name mtmjhl-wine-gamedbg --network mtmjhl-net \
  -v /www/docker/mtmjhl/servers/wineprefix:/opt/wineprefix \
  -v /www/docker/mtmjhl/servers:/opt/servers \
  -v /www/docker/mtmjhl/servers/hp:/opt/hp \
  --entrypoint bash mtmjhl-servers:latest /opt/servers/test_game_dbg.sh 2>&1
echo "RUN_GAMEDBG_EXIT=$?"
