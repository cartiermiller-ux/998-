#!/bin/bash
docker run --rm --name mtmjhl-ole-install --network mtmjhl-net \
  -v /www/docker/mtmjhl/servers/wineprefix:/opt/wineprefix \
  -v /www/docker/mtmjhl/servers:/opt/servers \
  --entrypoint bash mtmjhl-servers:latest /opt/servers/install_oledb.sh 2>&1
echo "RUN_INSTALL_OLEDB_EXIT=$?"
