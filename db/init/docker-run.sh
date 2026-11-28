#!/bin/bash
# =============================================================================
# mtmjhl-db / mtmjhl-redis 容器启动脚本（可重复执行；与 docker-compose.yml 参数一致）
#   用法: ./docker-run.sh all|redis|db
#   说明: Redis 首次启动需要预置 dump.rdb（房卡/机器人配置），见 restart_redis.sh；
#         本脚本在检测到没有 AOF 且存在 dump.rdb 时会自动做「RDB→AOF」初始化。
# =============================================================================
set -u
BASE=/www/docker/mtmjhl
NET=mtmjhl-net
SAPASS='MtRoot2026Xz9!'

mkdir -p $BASE/db/mssql $BASE/db/redis $BASE/db/bak $BASE/log

start_redis() {
  docker rm -f mtmjhl-redis >/dev/null 2>&1
  mkdir -p $BASE/db/redis
  # 首次初始化：只有 dump.rdb、没有 AOF 时，先以 appendonly no 加载 RDB，再转 AOF
  if [ -f "$BASE/db/redis/dump.rdb" ] && [ ! -d "$BASE/db/redis/appendonlydir" ]; then
    echo "[redis] 首次初始化：加载 dump.rdb 并写 AOF ..."
    chown -R 999:999 $BASE/db/redis; chmod 644 $BASE/db/redis/dump.rdb
    docker run -d --name mtmjhl-redis --hostname mtmjhl-redis --network $NET --ip 172.29.0.11 \
      -v $BASE/db/redis:/data redis:7-alpine redis-server --requirepass filePass --appendonly no
    sleep 4
    docker exec mtmjhl-redis redis-cli -a filePass config set appendonly yes >/dev/null 2>&1
    sleep 3
    docker exec mtmjhl-redis redis-cli -a filePass save >/dev/null 2>&1
    docker rm -f mtmjhl-redis >/dev/null 2>&1
  fi
  chown -R 999:999 $BASE/db/redis
  docker run -d --name mtmjhl-redis --hostname mtmjhl-redis \
    --network $NET --ip 172.29.0.11 --restart unless-stopped \
    -v $BASE/db/redis:/data \
    redis:7-alpine redis-server --requirepass filePass --appendonly yes --save 900 1
  echo "[redis] started: $(docker inspect mtmjhl-redis --format '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}')"
}

start_db() {
  docker rm -f mtmjhl-db >/dev/null 2>&1
  mkdir -p $BASE/db/mssql
  chown -R 10001:0 $BASE/db/mssql
  docker run -d --name mtmjhl-db --hostname mtmjhl-db \
    --network $NET --ip 172.29.0.10 --restart unless-stopped \
    -e ACCEPT_EULA=Y \
    -e MSSQL_SA_PASSWORD="$SAPASS" \
    -e MSSQL_PID=Developer \
    -e MSSQL_MEMORY_LIMIT_MB=${MSSQL_MEMORY_LIMIT_MB:-1024} \
    -e TZ=Asia/Shanghai \
    -v $BASE/db/mssql:/var/opt/mssql \
    -v $BASE/db/bak:/bak:ro \
    ${MSSQL_IMAGE:-mcr.microsoft.com/mssql/server:2019-latest}
  echo "[db] started: $(docker inspect mtmjhl-db --format '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}') (memlimit=${MSSQL_MEMORY_LIMIT_MB:-1024}MB)"
}

case "${1:-all}" in
  redis) start_redis ;;
  db) start_db ;;
  all) start_redis; start_db ;;
  *) echo "usage: $0 all|redis|db"; exit 1 ;;
esac
docker ps --filter name=mtmjhl- --format '{{.Names}}\t{{.Status}}\t{{.Image}}'
