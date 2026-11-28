#!/bin/bash
# 导出口径紧凑的 GameRoomInfo 端口表 + 创建测试账号
set -u
SAPASS='MtRoot2026Xz9!'
SQLCMD=/opt/mssql-tools18/bin/sqlcmd
OUT=/www/docker/mtmjhl/log/meta
mkdir -p "$OUT"
exec > >(tee -a "$OUT/ports_account.log") 2>&1
echo "================ ports/account $(date) ================"
sqlq() { docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -W -s '|' -Q "$1"; }

echo "######## 1) GameRoomInfo 行数 ########"
sqlq "SET NOCOUNT ON; SELECT COUNT(*) AS GameRoomInfo_rows FROM THPlatformDB.dbo.GameRoomInfo"
echo "######## 2) GameRoomInfo 关键字段（ServerID/Name/KindID/ServerKind/ServerPort/DataBaseAddr/ServerType/Nullity）########"
sqlq "SET NOCOUNT ON; SELECT ServerID, ServerKind, ServerPort, KindID, ServerName, DataBaseAddr, ServerType, Nullity FROM THPlatformDB.dbo.GameRoomInfo ORDER BY KindID, ServerKind" | tee "$OUT/GameRoomInfo_ports.txt"
echo "######## 3) GameRoomInfo 全部字段名（42列）########"
sqlq "SET NOCOUNT ON; SELECT c.column_id, c.name, ty.name FROM THPlatformDB.sys.columns c JOIN THPlatformDB.sys.types ty ON c.user_type_id=ty.user_type_id WHERE c.object_id=OBJECT_ID('THPlatformDB.dbo.GameRoomInfo') ORDER BY c.column_id"
echo "######## 4) GameKindItem 全量 ########"
sqlq "SET NOCOUNT ON; SELECT KindID, GameID, TypeID, JoinID, SortID, KindName, ProcessName, Nullity FROM THPlatformDB.dbo.GameKindItem ORDER BY KindID" | tee "$OUT/GameKindItem.txt"

echo "######## 5) 选一个可用账号做测试号（带 GameScoreInfo 且 Nullity=0）########"
sqlq "SET NOCOUNT ON; SELECT TOP 10 a.UserID, a.Accounts, a.NickName, a.LogonPass, a.Nullity, s.Score FROM THAccountsDB.dbo.AccountsInfo a LEFT JOIN THTreasureDB.dbo.GameScoreInfo s ON s.UserID=a.UserID WHERE a.Accounts NOT LIKE N'游客%' AND a.Nullity=0 AND s.UserID IS NOT NULL ORDER BY a.UserID DESC"

echo "######## 6) 创建/重置测试账号 13800138000 / abc123456（MD5 小写）########"
MD5=$(printf '%s' 'abc123456' | md5sum | awk '{print $1}')
echo "MD5(abc123456)=$MD5"
# 选已有账号：优先 non-guest 且 GameScoreInfo 存在；否则任意
PICK=$(docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -W -h -1 -Q "SET NOCOUNT ON; SELECT TOP 1 CAST(a.UserID AS varchar) FROM THAccountsDB.dbo.AccountsInfo a LEFT JOIN THTreasureDB.dbo.GameScoreInfo s ON s.UserID=a.UserID WHERE a.Accounts NOT LIKE N'游客%' AND a.Nullity=0 AND s.UserID IS NOT NULL ORDER BY a.UserID DESC" | tr -d '[:space:]')
echo "PICK UserID=$PICK"
if [ -z "${PICK:-}" ]; then echo "ERROR: no pick"; exit 1; fi

sqlq "SET NOCOUNT ON;
UPDATE THAccountsDB.dbo.AccountsInfo
SET Accounts=N'13800138000', RegAccounts=N'13800138000', NickName=N'测试玩家', LogonPass='$MD5', Nullity=0, IsVisitor=0
WHERE UserID=$PICK;
SELECT UserID, Accounts, NickName, LogonPass, Nullity, IsVisitor FROM THAccountsDB.dbo.AccountsInfo WHERE UserID=$PICK"

# 金币：确保 GameScoreInfo 有行，给 100 万
sqlq "SET NOCOUNT ON;
UPDATE THTreasureDB.dbo.GameScoreInfo SET Score=1000000 WHERE UserID=$PICK;
IF @@ROWCOUNT=0
  INSERT INTO THTreasureDB.dbo.GameScoreInfo (UserID, Score, Revenue, InsureScore, BuyScore, SellScore, NetGameScore, WinCount, LostCount, DrawCount, FleeCount, UserRight, MasterRight, MasterOrder, AllLogonTimes, PlayTimeCount, OnLineTimeCount, LastLogonIP, LastLogonDate, LastLogonMachine, RegisterIP, RegisterDate, RegisterMachine, ControlScore, ControlFlag, Tips)
  VALUES ($PICK, 1000000, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, N'', GETDATE(), N'', N'', GETDATE(), N'', 0, 0, 0);
SELECT UserID, Score, InsureScore FROM THTreasureDB.dbo.GameScoreInfo WHERE UserID=$PICK"

echo "######## 7) 同步 DB 连接配置到容器网络 ########"
sqlq "SET NOCOUNT ON; UPDATE THPlatformDB.dbo.DataBaseInfo SET DBAddr=N'172.29.0.10', DBPort=1433, DBUser=N'sa', DBPassword=N'MtRoot2026Xz9!'; SELECT * FROM THPlatformDB.dbo.DataBaseInfo"
sqlq "SET NOCOUNT ON; UPDATE THPlatformDB.dbo.GameGameItem SET DataBaseAddr=N'172.29.0.10'; SELECT TOP 3 GameID, GameName, DataBaseAddr, DataBaseName FROM THPlatformDB.dbo.GameGameItem"
sqlq "SET NOCOUNT ON; UPDATE THPlatformDB.dbo.GameRoomInfo SET DataBaseAddr=N'172.29.0.10' WHERE DataBaseAddr=N'127.0.0.1'; SELECT COUNT(*) AS rooms_updated FROM THPlatformDB.dbo.GameRoomInfo WHERE DataBaseAddr=N'172.29.0.10'"

echo "################ FINAL 账号信息 ################"
sqlq "SET NOCOUNT ON; SELECT a.UserID, a.Accounts, a.NickName, a.LogonPass, a.Nullity, s.Score FROM THAccountsDB.dbo.AccountsInfo a LEFT JOIN THTreasureDB.dbo.GameScoreInfo s ON s.UserID=a.UserID WHERE a.Accounts=N'13800138000'"
echo "================ ports/account done $(date) ================"
