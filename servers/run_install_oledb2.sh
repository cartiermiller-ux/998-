#!/bin/bash
docker run --rm --name mtmjhl-ole-install2 --network mtmjhl-net \
  -v /www/docker/mtmjhl/servers/wineprefix:/opt/wineprefix \
  -v /www/docker/mtmjhl/servers:/opt/servers \
  --entrypoint bash mtmjhl-servers:latest /opt/servers/install_oledb2.sh 2>&1
echo "RUN_INSTALL_OLEDB2_EXIT=$?"
