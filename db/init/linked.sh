#!/bin/bash
# =============================================================================
# linked server 建立与验证（网狐6603）
#   实测：Linux SQL Server 2019 支持 provider=SQLNCLI + @datasrc='(LOCAL)'，
#   tools/脚本/1,2,3,4,6.sql 可原样执行，无需兜底方案 c（4段式改3段式）。
#   注意：原包 tools 里缺 5.sql（应为 THGameMatchDBLink，指向 THGameMatchDB），
#         本脚本会补建 THGameMatchDB 库 + THGameMatchDBLink，
#         但该库表结构不在备份中，比赛(比赛场)相关过程运行时会报表不存在（不影响登录/普通游戏）。
#   用法: ./linked.sh
# =============================================================================
set -u
SAPASS='MtRoot2026Xz9!'
SQLCMD=/opt/mssql-tools18/bin/sqlcmd
SQLDIR=/www/docker/mtmjhl/db/sql
LOG=/www/docker/mtmjhl/log/linked.log
mkdir -p /www/docker/mtmjhl/log
exec > >(tee -a "$LOG") 2>&1
echo "================ linked server setup $(date) ================"

[ -f "$SQLDIR/1.sql" ] || { echo "ERROR: $SQLDIR/1.sql missing"; exit 1; }
for f in 1 2 3 4 6; do docker cp "$SQLDIR/$f.sql" "mtmjhl-db:/tmp/$f.sql"; done

runq() { docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -b -W -Q "$1"; }
runf() { docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -b -i "$1"; }

echo "--- 清理已存在 linked server（幂等） ---"
runq "SET NOCOUNT ON; DECLARE @n sysname; DECLARE c CURSOR FOR SELECT name FROM sys.servers WHERE is_linked=1; OPEN c; FETCH NEXT FROM c INTO @n; WHILE @@FETCH_STATUS=0 BEGIN BEGIN TRY EXEC sp_dropserver @server=@n, @droplogins='droplogins'; END TRY BEGIN CATCH PRINT 'drop fail '+@n; END CATCH FETCH NEXT FROM c INTO @n; END; CLOSE c; DEALLOCATE c;"

for f in 1 2 3 4 6; do
  echo "--- apply $f.sql ---"
  runf "/tmp/$f.sql" && echo "OK $f.sql" || echo "FAIL $f.sql"
done

echo "--- 补建 THGameMatchDB / THGameMatchDBLink（原包缺 5.sql）---"
runq "IF DB_ID('THGameMatchDB') IS NULL CREATE DATABASE THGameMatchDB;"
runq "IF EXISTS (SELECT 1 FROM sys.servers WHERE name='THGameMatchDBLink') EXEC sp_dropserver @server='THGameMatchDBLink', @droplogins='droplogins';
EXEC master.dbo.sp_addlinkedserver @server=N'THGameMatchDBLink', @srvproduct=N'THGameMatchDBLink', @provider=N'SQLNCLI', @datasrc=N'(LOCAL)', @catalog=N'THGameMatchDB';
EXEC master.dbo.sp_addlinkedsrvlogin @rmtsrvname=N'THGameMatchDBLink',@useself=N'True',@locallogin=NULL,@rmtuser=NULL,@rmtpassword=NULL;"
runq "EXEC sp_serveroption @server=N'THGameMatchDBLink', @optname=N'collation compatible', @optvalue=N'true';
EXEC sp_serveroption @server=N'THGameMatchDBLink', @optname=N'data access', @optvalue=N'true';
EXEC sp_serveroption @server=N'THGameMatchDBLink', @optname=N'rpc', @optvalue=N'true';
EXEC sp_serveroption @server=N'THGameMatchDBLink', @optname=N'rpc out', @optvalue=N'true';
EXEC sp_serveroption @server=N'THGameMatchDBLink', @optname=N'use remote collation', @optvalue=N'true';"

echo "===================== 验证 ====================="
echo "--- sys.servers ---"
runq "SET NOCOUNT ON; SELECT name, provider, data_source, catalog FROM sys.servers WHERE is_linked=1 ORDER BY name"
echo "--- OPENQUERY DB_NAME()（注意 THLogDBLink 的 catalog 原脚本就是 THAccountsDB）---"
for pair in "THAccountsDBLink:THAccountsDB" "THPlatformDBLink:THPlatformDB" "THLogDBLink:THAccountsDB" "THRecordDBLink:THRecordDB" "THTreasureDBLink:THTreasureDB" "THGameMatchDBLink:THGameMatchDB"; do
  link=${pair%%:*}
  runq "SET NOCOUNT ON; SELECT '$link' AS link, * FROM OPENQUERY([$link], 'SELECT DB_NAME() AS curdb')"
done
echo "--- 4 段式查询验证 ---"
runq "SET NOCOUNT ON;
SELECT 'THAccountsDBLink' AS link, COUNT(*) AS n FROM THAccountsDBLink.THAccountsDB.sys.tables
UNION ALL SELECT 'THPlatformDBLink', COUNT(*) FROM THPlatformDBLink.THPlatformDB.sys.tables
UNION ALL SELECT 'THLogDBLink', COUNT(*) FROM THLogDBLink.THLogDB.sys.tables
UNION ALL SELECT 'THRecordDBLink', COUNT(*) FROM THRecordDBLink.THRecordDB.sys.tables
UNION ALL SELECT 'THTreasureDBLink', COUNT(*) FROM THTreasureDBLink.THTreasureDB.sys.tables"
echo "--- 真实存储过程 EXEC 验证（含 4 段式引用）---"
runq "SET NOCOUNT ON; DECLARE @e nvarchar(255); EXEC THTreasureDB.dbo.GSP_GR_LoadSystemMessage 470; EXEC THTreasureDB.dbo.GSP_GR_LoadParameter 3400, 470; EXEC THAccountsDB.dbo.GSP_GP_QueryGrowLevel 42666054, N'0659c7992e268962384eb17fafe88364', N'127.0.0.1', N'machine', @e; EXEC THAccountsDB.dbo.NET_PW_EfficacyAccounts N'13800138000', N'0659c7992e268962384eb17fafe88364', N'127.0.0.1', @e OUTPUT; EXEC THTreasureDB.dbo.GSP_GR_WriteGameScore 42666054,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3400,470,'127.0.0.1'; SELECT 'proc-exec-ok' AS result"
echo "--- 引用 linked server 的对象统计 ---"
for db in THAccountsDB THTreasureDB THPlatformDB THRecordDB THLogDB; do
  n=$(docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -h -1 -Q "SET NOCOUNT ON; SELECT COUNT(*) FROM $db.sys.sql_modules WHERE definition LIKE '%DBLink%'")
  echo "$db: $n objects"
done
echo "================ linked setup done $(date) ================"
