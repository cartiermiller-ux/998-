#!/bin/bash
# DB 还原后元信息导出：表数量、表清单、游戏服/端口相关表、账号表、后台用户表
set -u
SAPASS='MtRoot2026Xz9!'
SQLCMD=/opt/mssql-tools18/bin/sqlcmd
OUT=/www/docker/mtmjhl/log/meta
mkdir -p "$OUT"
LOG=$OUT/meta.log
exec > >(tee -a "$LOG") 2>&1
echo "================ meta $(date) ================"

sqlq() { docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -W -Q "$1"; }
sqlraw() { docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -h -1 -W -s '|' -Q "SET NOCOUNT ON; $1"; }

echo "############ 1) 各库表数量 ############"
sqlq "SET NOCOUNT ON;
SELECT 'THAccountsDB' AS db, COUNT(*) AS tables FROM THAccountsDB.sys.tables
UNION ALL SELECT 'THTreasureDB', COUNT(*) FROM THTreasureDB.sys.tables
UNION ALL SELECT 'THPlatformDB', COUNT(*) FROM THPlatformDB.sys.tables
UNION ALL SELECT 'THRecordDB', COUNT(*) FROM THRecordDB.sys.tables
UNION ALL SELECT 'THLogDB', COUNT(*) FROM THLogDB.sys.tables"

echo "############ 2) 各库表清单 ############"
for db in THAccountsDB THTreasureDB THPlatformDB THRecordDB THLogDB; do
  sqlraw "SELECT s.name + '.' + t.name FROM $db.sys.tables t JOIN $db.sys.schemas s ON t.schema_id=s.schema_id ORDER BY 1" > "$OUT/tables_$db.txt"
  echo "--- $db ---"; cat "$OUT/tables_$db.txt" | tr '\n' ' '; echo
done

echo "############ 3) 含 Server/Game/Room/Port 关键字的表 ############"
for db in THAccountsDB THTreasureDB THPlatformDB THRecordDB THLogDB; do
  echo "--- $db ---"
  sqlraw "SELECT t.name FROM $db.sys.tables t WHERE t.name LIKE '%Server%' OR t.name LIKE '%Game%' OR t.name LIKE '%Room%' OR t.name LIKE '%Port%' OR t.name LIKE '%Kind%' ORDER BY t.name"
done

echo "############ 4) THAccountsDB.AccountsInfo 结构/行数/样本 ############"
sqlq "SET NOCOUNT ON; SELECT COUNT(*) AS AccountsInfo_rows FROM THAccountsDB.dbo.AccountsInfo"
sqlq "SET NOCOUNT ON; SELECT c.name, ty.name AS type, c.max_length, c.is_nullable FROM THAccountsDB.sys.columns c JOIN THAccountsDB.sys.types ty ON c.user_type_id=ty.user_type_id WHERE c.object_id=OBJECT_ID('THAccountsDB.dbo.AccountsInfo') ORDER BY c.column_id"
echo "--- AccountsInfo TOP 20 (pipe) ---"
sqlq "SET NOCOUNT ON; SELECT TOP 20 * FROM THAccountsDB.dbo.AccountsInfo"

echo "############ 5) THTreasureDB.GameScoreInfo 行数/结构 ############"
sqlq "SET NOCOUNT ON; SELECT COUNT(*) AS GameScoreInfo_rows FROM THTreasureDB.dbo.GameScoreInfo"
sqlq "SET NOCOUNT ON; SELECT c.name, ty.name AS type FROM THTreasureDB.sys.columns c JOIN THTreasureDB.sys.types ty ON c.user_type_id=ty.user_type_id WHERE c.object_id=OBJECT_ID('THTreasureDB.dbo.GameScoreInfo') ORDER BY c.column_id"

echo "############ 6) 后代用户表 sys_user（JeeSite）############"
sqlraw "SELECT name FROM THTreasureDB.dbo.sys_tables_placeholder WHERE 1=2" 2>/dev/null || true
sqlraw "SELECT name FROM THTreasureDB.sys.tables WHERE name LIKE 'sys_%' OR name LIKE '%user%' ORDER BY name"
echo "--- sys_user columns ---"
sqlq "SET NOCOUNT ON; SELECT c.name, ty.name AS type FROM THTreasureDB.sys.columns c JOIN THTreasureDB.sys.types ty ON c.user_type_id=ty.user_type_id WHERE c.object_id=OBJECT_ID('THTreasureDB.dbo.sys_user') ORDER BY c.column_id"
echo "--- sys_user rows ---"
sqlq "SET NOCOUNT ON; SELECT TOP 20 * FROM THTreasureDB.dbo.sys_user"
echo "================ meta done $(date) ================"
