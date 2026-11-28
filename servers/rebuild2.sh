#!/bin/bash
# rebuild image v2 (no build-time prefix), pull scottyhardy as fallback
echo "=== current build procs ==="
ps aux | grep -E "docker build|build\.sh|nohup bash build" | grep -v grep
echo "=== killing old build ==="
pkill -f "docker build --progress=plain -t mtmjhl-servers" && echo killed docker-build
pkill -f "bash build.sh" && echo killed build.sh
sleep 2
echo "=== leftover buildkit containers ==="
docker ps -a --filter "ancestor=moby/buildkit:buildx-stable-1" --format "{{.ID}} {{.Status}}"
for id in $(docker ps -aq --filter "ancestor=moby/buildkit:buildx-stable-1"); do
  docker rm -f "$id" 2>/dev/null && echo "removed buildkit container $id"
done
# also kill leftover wine processes from the aborted build (host view)
pkill -f "wineboot -u" 2>/dev/null; pkill -f "rundll32.exe setupapi" 2>/dev/null
pkill -f "/opt/wine-stable/lib/wine/i386-unix/wine" 2>/dev/null
sleep 1
echo "=== pulling scottyhardy/docker-wine in background ==="
nohup docker pull scottyhardy/docker-wine:latest > /tmp/pull_scotty.log 2>&1 &
echo "=== build v2 ==="
cd /www/docker/mtmjhl/servers || exit 1
docker build --progress=plain -t mtmjhl-servers:latest . > build2.out 2>&1
echo "BUILD2_EXIT=$?" | tee -a build2.out
tail -25 build2.out
echo "=== images ==="
docker images --format "{{.Repository}}:{{.Tag}}|{{.Size}}" | grep -E "mtmjhl|scotty|ubuntu"
