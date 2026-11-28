#!/bin/bash
# 列出引用 linked server 的对象（正确取名）并挑一个真实存储过程做 EXEC 验证
set -u
SAPASS='MtRoot2026Xz9!'
SQLCMD=/opt/mssql-tools18/bin/sqlcmd
OUT=/www/docker/mtmjhl/log/meta
mkdir -p "$OUT"
exec > >(tee -a "$OUT/linked_objects.log") 2>&1
echo "================ linked objects $(date) ================"
sqlq() { docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -W -s '|' -Q "$1"; }

for db in THAccountsDB THTreasureDB THPlatformDB THRecordDB THLogDB; do
  echo "########## $db ##########"
  sqlq "SET NOCOUNT ON; SELECT o.name, o.type_desc FROM $db.sys.sql_modules m JOIN $db.sys.objects o ON m.object_id=o.object_id WHERE m.definition LIKE '%DBLink%' ORDER BY o.type_desc, o.name" | tee "$OUT/linked_objs_$db.txt"
done

echo "########## 抽样：THAccountsDB 引用 linked server 的存储过程定义前 60 行 ##########"
sqlq "SET NOCOUNT ON; SELECT TOP 1 'DEF_START' AS x, definition FROM THAccountsDB.sys.sql_modules m JOIN THAccountsDB.sys.objects o ON m.object_id=o.object_id WHERE o.type='P' AND m.definition LIKE '%DBLink%' AND o.name NOT LIKE 'dt_%'" | head -70

echo "########## 4 段式引用计数（每个库中 4-part 名称出现的对象数）##########"
for db in THAccountsDB THTreasureDB THPlatformDB THRecordDB THLogDB; do
  sqlq "SET NOCOUNT ON; SELECT '$db' AS db, COUNT(*) AS objs FROM $db.sys.sql_modules m WHERE m.definition LIKE '%THAccountsDBLink.%' OR m.definition LIKE '%THTreasureDBLink.%' OR m.definition LIKE '%THPlatformDBLink.%' OR m.definition LIKE '%THRecordDBLink.%' OR m.definition LIKE '%THLogDBLink.%'"
done
echo "================ done $(date) ================"
