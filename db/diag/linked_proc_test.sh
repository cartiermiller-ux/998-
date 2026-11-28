#!/bin/bash
# 真实存储过程 EXEC 验证（含 4 段式 linked server 引用）+ 分布式事务(7391)风险评估
set -u
SAPASS='MtRoot2026Xz9!'
SQLCMD=/opt/mssql-tools18/bin/sqlcmd
OUT=/www/docker/mtmjhl/log/meta
mkdir -p "$OUT"
exec > >(tee -a "$OUT/linked_proc_test.log") 2>&1
echo "================ linked proc test $(date) ================"
sqlq() { docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -W -s '|' -Q "$1"; }
runq() { docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -Q "$1"; }

echo "######## A) 几个候选过程的参数列表 ########"
sqlq "SET NOCOUNT ON;
SELECT p.name, ISNULL(p.parameters, 'no-params') AS params
FROM THPlatformDB.sys.parameters p WHERE 1=0" 2>/dev/null || true
for db in THAccountsDB THTreasureDB THPlatformDB THRecordDB; do
  echo "--- $db 引用 linked server 的过程参数 ---"
  sqlq "SET NOCOUNT ON;
  SELECT o.name COLLATE DATABASE_DEFAULT AS proc_name,
         STUFF((SELECT ', ' + par.name COLLATE DATABASE_DEFAULT + ' ' + ty.name COLLATE DATABASE_DEFAULT
                FROM $db.sys.parameters par JOIN $db.sys.types ty ON par.user_type_id=ty.user_type_id
                WHERE par.object_id=o.object_id ORDER BY par.parameter_id
                FOR XML PATH('')), 1, 2, '') AS params
  FROM $db.sys.objects o
  WHERE o.type='P' AND o.is_ms_shipped=0 AND EXISTS
    (SELECT 1 FROM $db.sys.sql_modules m WHERE m.object_id=o.object_id AND m.definition LIKE '%DBLink%')
  ORDER BY o.name"
done

echo "######## B) EXEC 无参/只读过程（4段式引用实际执行） ########"
echo "--- THPlatformDB.GSP_GS_LoadGameMatchItem ---"
runq "EXEC THPlatformDB.dbo.GSP_GS_LoadGameMatchItem"
echo "rc=$?"
echo "--- THTreasureDB.GSP_GR_LoadSystemMessage ---"
runq "EXEC THTreasureDB.dbo.GSP_GR_LoadSystemMessage"
echo "rc=$?"
echo "--- THTreasureDB.GSP_GR_LoadParameter ---"
runq "EXEC THTreasureDB.dbo.GSP_GR_LoadParameter"
echo "rc=$?"
echo "--- THPlatformDB.GSP_GR_QueryTaskInfo (可能需参数，试 1) ---"
runq "EXEC THPlatformDB.dbo.GSP_GR_QueryTaskInfo 1"
echo "rc=$?"
echo "--- THTreasureDB.GSP_GR_QueryScoreRanking (可能需参数) ---"
runq "EXEC THTreasureDB.dbo.GSP_GR_QueryScoreRanking 0, 10"
echo "rc=$?"

echo "######## C) 带 4 段式引用的只读过程（THAccountsDB.GSP_GP_QueryGrowLevel） ########"
runq "EXEC THAccountsDB.dbo.GSP_GP_QueryGrowLevel 42666054, N'0659c7992e268962384eb17fafe88364', N'127.0.0.1'"
echo "rc=$?"

echo "######## D) 分布式事务/loopback 写测试（scratch 表，事务回滚） ########"
runq "IF OBJECT_ID('THLogDB.dbo.__mtmjhl_linktest') IS NULL CREATE TABLE THLogDB.dbo.__mtmjhl_linktest (id int, v varchar(20)); INSERT INTO THLogDB.dbo.__mtmjhl_linktest VALUES (1,'x')" 
echo "--- autocommit 4-part UPDATE via link ---"
runq "UPDATE THLogDBLink.THLogDB.dbo.__mtmjhl_linktest SET v='autocommit' WHERE id=1; SELECT * FROM THLogDB.dbo.__mtmjhl_linktest"
echo "rc=$?"
echo "--- explicit transaction 4-part UPDATE via link (可能 7391) ---"
runq "SET XACT_ABORT ON; BEGIN TRAN; UPDATE THLogDBLink.THLogDB.dbo.__mtmjhl_linktest SET v='in-tx' WHERE id=1; ROLLBACK; SELECT * FROM THLogDB.dbo.__mtmjhl_linktest"
echo "rc=$?"
runq "DROP TABLE THLogDB.dbo.__mtmjhl_linktest" >/dev/null 2>&1
echo "================ done $(date) ================"
