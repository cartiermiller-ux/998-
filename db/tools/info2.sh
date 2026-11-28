#!/bin/bash
# 游戏服/端口相关表定位 + 各库表行数
set -u
SAPASS='MtRoot2026Xz9!'
SQLCMD=/opt/mssql-tools18/bin/sqlcmd
OUT=/www/docker/mtmjhl/log/meta
mkdir -p "$OUT"
exec > >(tee -a "$OUT/info2.log") 2>&1
echo "================ info2 $(date) ================"
sqlq() { docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -W -Q "$1"; }
sqlraw() { docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -h -1 -W -s '|' -Q "SET NOCOUNT ON; $1"; }

echo "########## A) 各库表名+行数 ##########"
for db in THAccountsDB THTreasureDB THPlatformDB THRecordDB THLogDB; do
  echo "===== $db ====="
  sqlraw "SELECT t.name, SUM(p.rows) AS rows FROM $db.sys.tables t LEFT JOIN $db.sys.dm_db_partition_stats p ON p.object_id=t.object_id AND p.index_id IN (0,1) GROUP BY t.name ORDER BY t.name"
done

echo "########## B) 含 Server/Port/Addr/IP 字段的表 ##########"
for db in THAccountsDB THTreasureDB THPlatformDB THRecordDB THLogDB; do
  echo "===== $db ====="
  sqlraw "SELECT t.name AS tbl, c.name AS col, ty.name AS type FROM $db.sys.columns c JOIN $db.sys.tables t ON c.object_id=t.object_id JOIN $db.sys.types ty ON c.user_type_id=ty.user_type_id WHERE c.name LIKE '%Server%' OR c.name LIKE '%Port%' OR c.name LIKE '%Addr%' OR c.name LIKE '%IP%' OR c.name LIKE '%Kind%' ORDER BY t.name, c.column_id"
done

echo "########## C) THPlatformDB 表结构概览 ##########"
sqlq "SET NOCOUNT ON; SELECT t.name AS tbl, COUNT(c.column_id) AS cols FROM THPlatformDB.sys.tables t JOIN THPlatformDB.sys.columns c ON c.object_id=t.object_id GROUP BY t.name ORDER BY t.name"
echo "########## D) THPlatformDB 各表前 3 行样本（找端口配置用）##########"
sqlraw "SELECT t.name FROM THPlatformDB.sys.tables t ORDER BY t.name" | while IFS= read -r t; do
  [ -z "$t" ] && continue
  echo "----- $t -----"
  sqlq "SET NOCOUNT ON; SELECT TOP 3 * FROM THPlatformDB.dbo.[$t]"
done
echo "================ info2 done $(date) ================"
