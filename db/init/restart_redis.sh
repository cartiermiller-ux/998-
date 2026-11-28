#!/bin/bash
# =============================================================================
# 用预置 dump.rdb 初始化/重置 Redis（房卡配置 RoomCfg/RoomTotle/ServerInfo 等）
#   关键坑：redis-server --appendonly yes 时只从 AOF 加载，会忽略 dump.rdb！
#   步骤：以 appendonly no 启动（加载 dump.rdb）→ CONFIG SET appendonly yes（写 AOF）
#         → SAVE（写新 dump.rdb）→ 以最终参数重启验证数据仍在。
#   用法: ./restart_redis.sh [dump.rdb 路径]
# =============================================================================
set -u
BASE=/www/docker/mtmjhl
NET=mtmjhl-net
PASS=filePass
DUMP=${1:-$BASE/sources/extract/mtmjhl/Redis/dump.rdb}
[ -f "$DUMP" ] || DUMP=$BASE/sources/server/Redis/dump.rdb
[ -f "$DUMP" ] || { echo "ERROR: dump.rdb not found"; exit 1; }
echo "dump.rdb=$DUMP ($(stat -c%s "$DUMP") bytes)"

echo "=== 1) 停止并准备数据目录 ==="
docker rm -f mtmjhl-redis >/dev/null 2>&1
mkdir -p $BASE/db/redis
rm -rf $BASE/db/redis/appendonlydir $BASE/db/redis/appendonly.aof
cp -f "$DUMP" $BASE/db/redis/dump.rdb
chown -R 999:999 $BASE/db/redis
chmod 644 $BASE/db/redis/dump.rdb

echo "=== 2) appendonly no 启动，加载 dump.rdb ==="
docker run -d --name mtmjhl-redis --hostname mtmjhl-redis --network $NET --ip 172.29.0.11 \
  -v $BASE/db/redis:/data redis:7-alpine redis-server --requirepass $PASS --appendonly no
sleep 4
echo "dbsize after RDB load: $(docker exec mtmjhl-redis redis-cli -a $PASS dbsize 2>/dev/null)"

echo "=== 3) 固化 AOF + RDB ==="
docker exec mtmjhl-redis redis-cli -a $PASS config set appendonly yes >/dev/null 2>&1
sleep 3
docker exec mtmjhl-redis redis-cli -a $PASS save >/dev/null 2>&1
ls -l $BASE/db/redis $BASE/db/redis/appendonlydir

echo "=== 4) 以最终参数重启并验证 ==="
docker rm -f mtmjhl-redis >/dev/null 2>&1
docker run -d --name mtmjhl-redis --hostname mtmjhl-redis \
  --network $NET --ip 172.29.0.11 --restart unless-stopped \
  -v $BASE/db/redis:/data redis:7-alpine redis-server --requirepass $PASS --appendonly yes --save 900 1
sleep 4
echo "PING: $(docker exec mtmjhl-redis redis-cli -a $PASS ping 2>/dev/null)"
echo "dbsize: $(docker exec mtmjhl-redis redis-cli -a $PASS dbsize 2>/dev/null)"
echo "RoomCfg*: $(docker exec mtmjhl-redis redis-cli -a $PASS --scan --pattern 'RoomCfg*' 2>/dev/null | wc -l) keys"
echo "RoomTotle*: $(docker exec mtmjhl-redis redis-cli -a $PASS --scan --pattern '*RoomTotle*' 2>/dev/null | wc -l) keys"
echo "ServerInfo*: $(docker exec mtmjhl-redis redis-cli -a $PASS --scan --pattern '*ServerInfo*' 2>/dev/null | wc -l) keys"
docker ps --filter name=mtmjhl-redis --format '{{.Names}} {{.Status}}'
docker inspect mtmjhl-redis --format 'IP={{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}'
