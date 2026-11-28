#!/bin/bash
# 扫描所有被引用的 linked server 名称，找出缺失的（如 THGameMatchDBLink）
set -u
SAPASS='MtRoot2026Xz9!'
SQLCMD=/opt/mssql-tools18/bin/sqlcmd
OUT=/www/docker/mtmjhl/log/meta
mkdir -p "$OUT"
exec > >(tee -a "$OUT/link_names.log") 2>&1
echo "================ link names scan $(date) ================"
raw() { docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -h -1 -W -s '|' -Q "SET NOCOUNT ON; $1"; }
echo "######## 1) 所有对象定义中出现的 *Link 名称（distinct） ########"
for db in THAccountsDB THTreasureDB THPlatformDB THRecordDB THLogDB; do
  echo "--- $db ---"
  raw "SELECT m.definition FROM $db.sys.sql_modules m" 2>/dev/null | grep -oE '[A-Za-z_]+Link' | sort -u
done | tee "$OUT/link_names.txt"
echo "######## 2) 已注册的 linked server ########"
raw "SELECT name FROM sys.servers WHERE is_linked=1 ORDER BY name"
echo "######## 3) 引用非本地 linked server 的对象清单（排除已知 5 个） ########"
for db in THAccountsDB THTreasureDB THPlatformDB THRecordDB THLogDB; do
  echo "--- $db ---"
  raw "SELECT o.name FROM $db.sys.sql_modules m JOIN $db.sys.objects o ON m.object_id=o.object_id WHERE m.definition LIKE '%THGameMatchDBLink%' OR m.definition LIKE '%THGameDBLink%' OR m.definition LIKE '%THGameRoomDBLink%' ORDER BY o.name"
done
echo "######## 4) GSP_GR_WriteGameScore 完整参数 ########"
raw "SELECT par.name + ' ' + ty.name COLLATE DATABASE_DEFAULT FROM THTreasureDB.sys.parameters par JOIN THTreasureDB.sys.types ty ON par.user_type_id=ty.user_type_id WHERE par.object_id=OBJECT_ID('THTreasureDB.dbo.GSP_GR_WriteGameScore') ORDER BY par.parameter_id" 2>/dev/null || \
docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -h -1 -W -s '|' -Q "SET NOCOUNT ON; SELECT par.name, ty.name FROM THTreasureDB.sys.parameters par JOIN THTreasureDB.sys.types ty ON par.user_type_id=ty.user_type_id WHERE par.object_id=OBJECT_ID('THTreasureDB.dbo.GSP_GR_WriteGameScore') ORDER BY par.parameter_id"
echo "######## 5) GSP_GS_LoadGameMatchItem 定义前 40 行 ########"
docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -W -Q "SET NOCOUNT ON; SELECT definition FROM THPlatformDB.sys.sql_modules WHERE object_id=OBJECT_ID('THPlatformDB.dbo.GSP_GS_LoadGameMatchItem')" 2>&1 | head -45
echo "######## 6) THPlatformDB 中 Match 相关表 ########"
docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -W -Q "SET NOCOUNT ON; SELECT name FROM THPlatformDB.sys.tables WHERE name LIKE '%Match%'"
echo "######## 7) 全库扫描 THGameMatchDB 字样出现的对象数 ########"
raw "SELECT COUNT(*) FROM (SELECT 1 AS x) t" >/dev/null 2>&1
for db in THAccountsDB THTreasureDB THPlatformDB THRecordDB THLogDB; do
  n=$(raw "SELECT COUNT(*) FROM $db.sys.sql_modules WHERE definition LIKE '%THGameMatchDB%'")
  echo "$db: $n"
done
echo "================ done $(date) ================"
