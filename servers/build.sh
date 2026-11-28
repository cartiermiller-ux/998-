#!/bin/bash
cd /www/docker/mtmjhl/servers
docker build --progress=plain -t mtmjhl-servers:latest . 2>&1 | tee build.log
echo "BUILD_EXIT=$?" >> build.log
