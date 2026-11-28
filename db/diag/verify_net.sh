#!/bin/bash
# 网络连通性验证（从临时 ubuntu 容器访问 mtmjhl-net 内固定 IP）
echo "=== from temp ubuntu container (mtmjhl-net) ==="
docker run --rm --network mtmjhl-net ubuntu:22.04 bash -c 'timeout 3 bash -c "exec 3<>/dev/tcp/172.29.0.10/1433" && echo "172.29.0.10:1433 TCP OK" || echo "172.29.0.10:1433 FAIL"'
docker run --rm --network mtmjhl-net ubuntu:22.04 bash -c 'timeout 3 bash -c "exec 3<>/dev/tcp/172.29.0.11/6379" && echo "172.29.0.11:6379 TCP OK" || echo "172.29.0.11:6379 FAIL"'
echo "=== containers ==="
docker ps --filter name=mtmjhl- --format '{{.Names}}\t{{.Status}}\t{{.Ports}}'
echo "=== IPs ==="
for c in mtmjhl-db mtmjhl-redis mtmjhl-web mtmjhl-servers mtmjhl-static; do
  ip=$(docker inspect "$c" --format '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' 2>/dev/null)
  [ -n "$ip" ] && echo "$c -> $ip"
done
