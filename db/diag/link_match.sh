#!/bin/bash
# 补齐 THGameMatchDBLink（原库有 6 个 linked server，tools 里缺 5.sql）＋核心计分过程 EXEC 验证
set -u
SAPASS='MtRoot2026Xz9!'
SQLCMD=/opt/mssql-tools18/bin/sqlcmd
OUT=/www/docker/mtmjhl/log/meta
mkdir -p "$OUT"
exec > >(tee -a "$OUT/link_match.log") 2>&1
echo "================ match link $(date) ================"
runq() { docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -W -Q "$1" 2>&1; echo "[rc=$?]"; }
raw() { docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -h -1 -W -s '|' -Q "SET NOCOUNT ON; $1"; }

echo "######## 1) THGameMatchDB 相关对象引用的表名 ########"
for db in THAccountsDB THTreasureDB THPlatformDB THRecordDB; do
  docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -W -h -1 -Q "SET NOCOUNT ON; SELECT m.definition FROM $db.sys.sql_modules m WHERE m.definition LIKE '%THGameMatchDBLink%'" 2>/dev/null | grep -oE 'THGameMatchDB\.dbo\.[A-Za-z_]+' | sort -u
done

echo "######## 2) 创建 THGameMatchDB 库 + THGameMatchDBLink（原脚本缺 5.sql） ########"
runq "IF DB_ID('THGameMatchDB') IS NULL CREATE DATABASE THGameMatchDB; SELECT name FROM sys.databases WHERE name='THGameMatchDB'"
runq "IF EXISTS (SELECT 1 FROM sys.servers WHERE name='THGameMatchDBLink') EXEC sp_dropserver @server='THGameMatchDBLink', @droplogins='droplogins'; EXEC master.dbo.sp_addlinkedserver @server=N'THGameMatchDBLink', @srvproduct=N'THGameMatchDBLink', @provider=N'SQLNCLI', @datasrc=N'(LOCAL)', @catalog=N'THGameMatchDB'; EXEC master.dbo.sp_addlinkedsrvlogin @rmtsrvname=N'THGameMatchDBLink',@useself=N'True',@locallogin=NULL,@rmtuser=NULL,@rmtpassword=NULL;"
runq "EXEC sp_serveroption @server=N'THGameMatchDBLink', @optname=N'collation compatible', @optvalue=N'true'; EXEC sp_serveroption @server=N'THGameMatchDBLink', @optname=N'data access', @optvalue=N'true'; EXEC sp_serveroption @server=N'THGameMatchDBLink', @optname=N'rpc', @optvalue=N'true'; EXEC sp_serveroption @server=N'THGameMatchDBLink', @optname=N'rpc out', @optvalue=N'true'; EXEC sp_serveroption @server=N'THGameMatchDBLink', @optname=N'use remote collation', @optvalue=N'true';"
echo "--- 全部 linked server ---"
runq "SELECT name, provider, data_source, catalog FROM sys.servers WHERE is_linked=1 ORDER BY name"

echo "######## 3) 核心计分过程 EXEC（0 变动，验证写入路径可用） ########"
runq "EXEC THTreasureDB.dbo.GSP_GR_WriteGameScore 42666054, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3400, 470, '127.0.0.1'"
echo "--- 金币复查 ---"
runq "SELECT UserID, Score FROM THTreasureDB.dbo.GameScoreInfo WHERE UserID=42666054"

echo "######## 4) 比赛类过程现在是否可编译调用 ########"
runq "DECLARE @e nvarchar(255); EXEC THPlatformDB.dbo.GSP_GS_LoadGameMatchItem 3400, 0, 0, @e OUTPUT; SELECT @e AS err"
runq "EXEC THPlatformDB.dbo.GSP_GS_LoadMatchReward 0, 0"
runq "DECLARE @e nvarchar(255); EXEC THPlatformDB.dbo.GSP_GS_LoadMatchSignupList 42666054, @e OUTPUT; SELECT @e AS err"

echo "######## 5) 常用业务过程冒烟（只读） ########"
runq "EXEC THTreasureDB.dbo.GSP_GR_LoadSpreadInfo 42666054"
runq "DECLARE @e nvarchar(255); EXEC THTreasureDB.dbo.GSP_GR_QueryScoreRanking @e OUTPUT; SELECT @e AS err"
runq "DECLARE @e nvarchar(255); EXEC THAccountsDB.dbo.NET_PW_Signin 42666054, N'127.0.0.1', @e OUTPUT; SELECT @e AS err"
echo "================ done $(date) ================"
