#!/bin/bash
# 修正测试账号金币为 500 万
set -u
SAPASS='MtRoot2026Xz9!'
SQLCMD=/opt/mssql-tools18/bin/sqlcmd
echo "=== 更新测试账号金币 500 万 ==="
docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -W -s '|' -Q "SET NOCOUNT ON;
UPDATE THTreasureDB.dbo.GameScoreInfo SET Score=5000000 WHERE UserID IN (42666054, 42645379, 42636558);
SELECT a.UserID, a.Accounts, a.NickName, a.LogonPass, a.Nullity, a.IsVisitor, s.Score
FROM THAccountsDB.dbo.AccountsInfo a LEFT JOIN THTreasureDB.dbo.GameScoreInfo s ON s.UserID=a.UserID
WHERE a.Accounts IN (N'13800138000',N'13800138001',N'13800138002') ORDER BY a.Accounts"
