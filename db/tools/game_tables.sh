#!/bin/bash
# 游戏服端口配置 / 账号信息 导出（给 Lead / wine-svc / client）
set -u
SAPASS='MtRoot2026Xz9!'
SQLCMD=/opt/mssql-tools18/bin/sqlcmd
OUT=/www/docker/mtmjhl/log/meta
mkdir -p "$OUT"
exec > >(tee -a "$OUT/game_tables.log") 2>&1
echo "================ game tables $(date) ================"
sqlq() { docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -W -s '|' -Q "$1"; }
sqlh() { docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -W -s '|' -h -1 -Q "SET NOCOUNT ON; $1"; }

echo "########## A) 各库表清单 ##########"
for db in THAccountsDB THTreasureDB THPlatformDB THRecordDB THLogDB; do
  echo "--- $db ---"; cat "$OUT/tables_$db.txt" 2>/dev/null | tr '\n' ' '; echo
done

echo "########## B) THPlatformDB.GameRoomInfo 全量 ##########"
sqlq "SET NOCOUNT ON; SELECT * FROM THPlatformDB.dbo.GameRoomInfo" | tee "$OUT/GameRoomInfo.txt"
echo "########## C) THPlatformDB.GameKindItem ##########"
sqlq "SET NOCOUNT ON; SELECT * FROM THPlatformDB.dbo.GameKindItem" | tee "$OUT/GameKindItem.txt"
echo "########## D) THPlatformDB.GameGameItem ##########"
sqlq "SET NOCOUNT ON; SELECT * FROM THPlatformDB.dbo.GameGameItem" | tee "$OUT/GameGameItem.txt"
echo "########## E) THPlatformDB.DataBaseInfo ##########"
sqlq "SET NOCOUNT ON; SELECT * FROM THPlatformDB.dbo.DataBaseInfo" | tee "$OUT/DataBaseInfo.txt"
echo "########## F) THPlatformDB.GameConfig / GameNodeItem / GamePageItem / GameNewS / GameKindItemWeb ##########"
for t in GameConfig GameNodeItem GamePageItem GameNewS GameKindItemWeb GlobalPlayPresent; do
  echo "----- $t -----"
  sqlq "SET NOCOUNT ON; SELECT * FROM THPlatformDB.dbo.$t" | head -20
done
echo "########## G) THAccountsDB.GameItemInfo / GameRoomInfo / GameKindItem ##########"
for t in GameItemInfo GameRoomInfo GameKindItem GameConfig; do
  exists=$(sqlh "SELECT COUNT(*) FROM THAccountsDB.sys.tables WHERE name='$t'")
  echo "----- THAccountsDB.$t exists=$exists -----"
  [ "$exists" = "1" ] && sqlq "SET NOCOUNT ON; SELECT TOP 50 * FROM THAccountsDB.dbo.$t" | head -30
done
echo "########## H) 账号统计 ##########"
sqlq "SET NOCOUNT ON; SELECT COUNT(*) AS total_accounts FROM THAccountsDB.dbo.AccountsInfo"
sqlq "SET NOCOUNT ON; SELECT COUNT(*) AS non_guest FROM THAccountsDB.dbo.AccountsInfo WHERE Accounts NOT LIKE N'游客%'"
echo "--- 末 20 个账号（UserID/Accounts/NickName/LogonPass/Nullity/RegisterDate）---"
sqlq "SET NOCOUNT ON; SELECT TOP 20 UserID, Accounts, NickName, LogonPass, Nullity, RegisterDate FROM THAccountsDB.dbo.AccountsInfo ORDER BY UserID DESC"
echo "--- 可能的手机号账号（Accounts 11 位数字）---"
sqlq "SET NOCOUNT ON; SELECT TOP 20 UserID, Accounts, NickName, LogonPass, Nullity FROM THAccountsDB.dbo.AccountsInfo WHERE Accounts LIKE '[0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9]' ORDER BY UserID"
echo "--- 是否已存在 13800138000 ---"
sqlq "SET NOCOUNT ON; SELECT UserID, Accounts, NickName, LogonPass, Nullity FROM THAccountsDB.dbo.AccountsInfo WHERE Accounts=N'13800138000'"
echo "########## I) 含 LogonPass 的存储过程/对象 ##########"
for db in THAccountsDB THTreasureDB THPlatformDB; do
  echo "--- $db ---"
  sqlh "SELECT o.name + ' [' + o.type + ']' FROM $db.sys.sql_modules m JOIN $db.sys.objects o ON m.object_id=o.object_id WHERE m.definition LIKE '%LogonPass%' ORDER BY o.name"
done
echo "########## J) THTreasureDB 端相关表 ##########"
for t in GameScoreInfo GameScoreLocker SystemPond SystemStreamInfo UserCurrencyInfo; do
  echo "----- $t -----"
  sqlq "SET NOCOUNT ON; SELECT TOP 5 * FROM THTreasureDB.dbo.$t" | head -12
done
echo "================ game tables done $(date) ================"
