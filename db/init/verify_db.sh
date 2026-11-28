#!/bin/bash
# =============================================================================
# DB 侧总验收：容器/网络/库表/linked server/Redis/测试账号 + 跨容器连通性
#   用法: ./verify_db.sh
# =============================================================================
set -u
SAPASS='MtRoot2026Xz9!'
SQLCMD=/opt/mssql-tools18/bin/sqlcmd
LOG=/www/docker/mtmjhl/log/verify_db.log
mkdir -p /www/docker/mtmjhl/log
exec > >(tee -a "$LOG") 2>&1
echo "================ verify_db $(date) ================"
sqlq() { docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -W -Q "$1"; }

echo "### 1) 容器状态/IP ###"
docker ps --filter name=mtmjhl- --format '{{.Names}}\t{{.Status}}\t{{.Image}}\t{{.Ports}}'
for c in mtmjhl-db mtmjhl-redis mtmjhl-web; do
  echo "$c -> $(docker inspect "$c" --format '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' 2>/dev/null)"
done

echo "### 2) 库状态与表数 ###"
sqlq "SET NOCOUNT ON; SELECT name, state_desc FROM sys.databases WHERE name LIKE 'TH%' ORDER BY name"
sqlq "SET NOCOUNT ON;
SELECT 'THAccountsDB' AS db, COUNT(*) AS tables FROM THAccountsDB.sys.tables
UNION ALL SELECT 'THTreasureDB', COUNT(*) FROM THTreasureDB.sys.tables
UNION ALL SELECT 'THPlatformDB', COUNT(*) FROM THPlatformDB.sys.tables
UNION ALL SELECT 'THRecordDB', COUNT(*) FROM THRecordDB.sys.tables
UNION ALL SELECT 'THLogDB', COUNT(*) FROM THLogDB.sys.tables
UNION ALL SELECT 'THGameMatchDB', COUNT(*) FROM THGameMatchDB.sys.tables"

echo "### 3) linked server ###"
sqlq "SET NOCOUNT ON; SELECT name, provider, data_source, catalog FROM sys.servers WHERE is_linked=1 ORDER BY name"
sqlq "SET NOCOUNT ON;
SELECT 'THAccountsDBLink' AS link, COUNT(*) AS n FROM THAccountsDBLink.THAccountsDB.sys.tables
UNION ALL SELECT 'THPlatformDBLink', COUNT(*) FROM THPlatformDBLink.THPlatformDB.sys.tables
UNION ALL SELECT 'THTreasureDBLink', COUNT(*) FROM THTreasureDBLink.THTreasureDB.sys.tables
UNION ALL SELECT 'THRecordDBLink', COUNT(*) FROM THRecordDBLink.THRecordDB.sys.tables
UNION ALL SELECT 'THLogDBLink', COUNT(*) FROM THLogDBLink.THLogDB.sys.tables"

echo "### 4) 账号/金币/测试号 ###"
sqlq "SET NOCOUNT ON; SELECT COUNT(*) AS accounts FROM THAccountsDB.dbo.AccountsInfo; SELECT COUNT(*) AS game_score_rows FROM THTreasureDB.dbo.GameScoreInfo"
sqlq "SET NOCOUNT ON; SELECT a.UserID, a.Accounts, a.NickName, a.LogonPass, a.Nullity, s.Score
FROM THAccountsDB.dbo.AccountsInfo a LEFT JOIN THTreasureDB.dbo.GameScoreInfo s ON s.UserID=a.UserID
WHERE a.Accounts IN (N'13800138000',N'13800138001',N'13800138002') ORDER BY a.Accounts"

echo "### 5) Redis ###"
docker exec mtmjhl-redis redis-cli -a filePass ping 2>/dev/null
echo "dbsize=$(docker exec mtmjhl-redis redis-cli -a filePass dbsize 2>/dev/null)"
echo "RoomCfg keys=$(docker exec mtmjhl-redis redis-cli -a filePass --scan --pattern 'RoomCfg*' 2>/dev/null | wc -l)"
echo "ServerInfo keys=$(docker exec mtmjhl-redis redis-cli -a filePass --scan --pattern '*ServerInfo*' 2>/dev/null | wc -l)"

echo "### 6) 跨容器连通性（临时 ubuntu 容器） ###"
docker run --rm --network mtmjhl-net ubuntu:22.04 bash -c 'timeout 3 bash -c "exec 3<>/dev/tcp/172.29.0.10/1433" && echo "172.29.0.10:1433 OK" || echo "172.29.0.10:1433 FAIL"'
docker run --rm --network mtmjhl-net ubuntu:22.04 bash -c 'timeout 3 bash -c "exec 3<>/dev/tcp/172.29.0.11/6379" && echo "172.29.0.11:6379 OK" || echo "172.29.0.11:6379 FAIL"'

echo "### 7) GameRoomInfo 端口表（麻将胡了 3400 + 全部） ###"
sqlq "SET NOCOUNT ON; SELECT ServerID, ServerKind, ServerPort, KindID, ServerName, DataBaseAddr FROM THPlatformDB.dbo.GameRoomInfo ORDER BY KindID, ServerKind"
echo "================ done $(date) ================"
