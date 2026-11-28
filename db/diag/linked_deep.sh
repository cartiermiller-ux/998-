#!/bin/bash
# linked server 深入验证：真实过程 EXEC + 显式事务/loopback 行为（决定是否需要兜底方案 c）
set -u
SAPASS='MtRoot2026Xz9!'
SQLCMD=/opt/mssql-tools18/bin/sqlcmd
OUT=/www/docker/mtmjhl/log/meta
mkdir -p "$OUT"
exec > >(tee -a "$OUT/linked_deep.log") 2>&1
echo "================ linked deep test $(date) ================"
runq() { docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -W -Q "$1" 2>&1; echo "[rc=$?]"; }

echo "######## 1) 真实过程 EXEC（autocommit，即服务端通常调用方式） ########"
echo "--- THTreasureDB.GSP_GR_LoadSystemMessage 470 ---"; runq "DECLARE @e nvarchar(255); EXEC THTreasureDB.dbo.GSP_GR_LoadSystemMessage 470; SELECT 'ok' AS r"
echo "--- THTreasureDB.GSP_GR_LoadParameter 3400, 470 ---"; runq "EXEC THTreasureDB.dbo.GSP_GR_LoadParameter 3400, 470"
echo "--- THPlatformDB.GSP_GS_LoadGameMatchItem 3400 ---"; runq "DECLARE @e nvarchar(255); EXEC THPlatformDB.dbo.GSP_GS_LoadGameMatchItem 3400, 0, 0, @e; SELECT @e AS err"
echo "--- THAccountsDB.GSP_GP_QueryGrowLevel ---"; runq "DECLARE @e nvarchar(255); EXEC THAccountsDB.dbo.GSP_GP_QueryGrowLevel 42666054, N'0659c7992e268962384eb17fafe88364', N'127.0.0.1', N'machine', @e; SELECT @e AS err"
echo "--- THTreasureDB.GSP_GR_WriteGameScore (0 变动，测试写入路径) ---"; runq "EXEC THTreasureDB.dbo.GSP_GR_WriteGameScore 42666054, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0"
echo "--- 测试后账号金币 ---"; runq "SELECT UserID, Score FROM THTreasureDB.dbo.GameScoreInfo WHERE UserID=42666054"

echo "######## 2) 显式事务中的 linked server 行为 ########"
echo "--- 2a) BEGIN TRAN + 4段式读 ---"
runq "BEGIN TRAN; SELECT COUNT(*) AS n FROM THAccountsDBLink.THAccountsDB.dbo.AccountsInfo; ROLLBACK;"
echo "--- 2b) BEGIN TRAN + 3段式跨库读 ---"
runq "BEGIN TRAN; SELECT COUNT(*) AS n FROM THAccountsDB.dbo.AccountsInfo; ROLLBACK;"
echo "--- 2c) BEGIN TRAN + EXEC 只读过程(内部含4段式) ---"
runq "BEGIN TRAN; DECLARE @e nvarchar(255); EXEC THTreasureDB.dbo.GSP_GR_LoadSystemMessage 470; ROLLBACK; SELECT 'after-rollback' AS r"
echo "--- 2d) BEGIN TRAN + 4段式写(scratch) ---"
runq "IF OBJECT_ID('THLogDB.dbo.__lt2') IS NOT NULL DROP TABLE THLogDB.dbo.__lt2; CREATE TABLE THLogDB.dbo.__lt2(id int); INSERT INTO THLogDB.dbo.__lt2 VALUES(1); BEGIN TRAN; UPDATE THLogDBLink.THLogDB.dbo.__lt2 SET id=2; ROLLBACK; SELECT * FROM THLogDB.dbo.__lt2; DROP TABLE THLogDB.dbo.__lt2;"

echo "######## 3) 过程定义里的事务语句统计（是否内部 BEGIN TRAN + 4段式） ########"
for db in THAccountsDB THTreasureDB THPlatformDB THRecordDB; do
  echo "--- $db ---"
  docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -W -h -1 -s '|' -Q "SET NOCOUNT ON; SELECT o.name, CASE WHEN m.definition LIKE '%BEGIN TRAN%' THEN 'HAS_TX' ELSE 'no_tx' END FROM $db.sys.sql_modules m JOIN $db.sys.objects o ON m.object_id=o.object_id WHERE m.definition LIKE '%DBLink%' ORDER BY o.name" 2>&1 | head -40
done

echo "######## 4) 服务端(Go)登录过程相关：NET_PW_EfficacyAccounts 等测试 ########"
runq "DECLARE @e nvarchar(255); EXEC THAccountsDB.dbo.NET_PW_EfficacyAccounts N'13800138000', N'0659c7992e268962384eb17fafe88364', N'127.0.0.1', @e OUTPUT; SELECT @e AS err"
echo "================ done $(date) ================"
