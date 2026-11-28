#!/bin/bash
echo "=== $(date -Is) build phases ==="
grep -E "^#[0-9]+ (DONE|ERROR)" /www/docker/mtmjhl/servers/build.out | tail -6
echo "--- tail ---"
tail -c 700 /www/docker/mtmjhl/servers/build.out
echo
echo "=== images ==="
docker images --format "{{.Repository}}:{{.Tag}}|{{.Size}}"
echo "=== sources ==="
ls -la /www/docker/mtmjhl/sources/ | tail -18
echo "=== mem ==="
free -m | head -2
