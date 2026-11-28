#!/bin/bash
# 建/改 2 个额外测试账号 + 修复脚本收尾验证
set -u
SAPASS='MtRoot2026Xz9!'
SQLCMD=/opt/mssql-tools18/bin/sqlcmd
OUT=/www/docker/mtmjhl/log/meta
mkdir -p "$OUT"
exec > >(tee -a "$OUT/test_accounts.log") 2>&1
echo "================ test accounts $(date) ================"
sqlq() { docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -W -s '|' -Q "$1"; }

MD5=$(printf '%s' 'abc123456' | md5sum | awk '{print $1}')
echo "MD5(abc123456)=$MD5"
# 取两个可用 UserID（已有 GameScoreInfo 行的 non-guest 账号，排除已用的 42666054）
PICKS=$(docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -W -h -1 -Q "SET NOCOUNT ON; SELECT TOP 2 CAST(a.UserID AS varchar) FROM THAccountsDB.dbo.AccountsInfo a JOIN THTreasureDB.dbo.GameScoreInfo s ON s.UserID=a.UserID WHERE a.Accounts NOT LIKE N'游客%' AND a.Accounts <> N'13800138000' AND a.Nullity=0 ORDER BY a.UserID DESC" | tr -d ' \r' | sed '/^$/d')
set -- $PICKS
U1=${1:-}; U2=${2:-}
echo "PICK1=$U1 PICK2=$U2"
[ -z "$U1" ] || [ -z "$U2" ] && { echo "ERROR: not enough picks"; exit 1; }

upd() {
  local uid=$1 acc=$2 nick=$3
  sqlq "SET NOCOUNT ON;
  UPDATE THAccountsDB.dbo.AccountsInfo SET Accounts=N'$acc', RegAccounts=N'$acc', NickName=N'$nick', LogonPass='$MD5', Nullity=0, IsVisitor=0 WHERE UserID=$uid;
  UPDATE THTreasureDB.dbo.GameScoreInfo SET Score=5000000 WHERE UserID=$uid;
  IF @@ROWCOUNT=0 INSERT INTO THTreasureDB.dbo.GameScoreInfo (UserID, Score, Revenue, InsureScore, BuyScore, SellScore, NetGameScore, WinCount, LostCount, DrawCount, FleeCount, UserRight, MasterRight, MasterOrder, AllLogonTimes, PlayTimeCount, OnLineTimeCount, LastLogonIP, LastLogonDate, LastLogonMachine, RegisterIP, RegisterDate, RegisterMachine, ControlScore, ControlFlag, Tips) VALUES ($uid, 5000000, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, N'', GETDATE(), N'', N'', GETDATE(), N'', 0, 0, 0);
  SELECT $uid AS uid"
}
upd "$U1" "13800138001" "测试玩家2"
upd "$U2" "13800138002" "测试玩家3"

echo "########## 全部测试账号 ##########"
sqlq "SET NOCOUNT ON; SELECT a.UserID, a.Accounts, a.NickName, a.LogonPass, a.Nullity, a.IsVisitor, s.Score FROM THAccountsDB.dbo.AccountsInfo a LEFT JOIN THTreasureDB.dbo.GameScoreInfo s ON s.UserID=a.UserID WHERE a.Accounts IN (N'13800138000',N'13800138001',N'13800138002') ORDER BY a.Accounts"

echo "########## 登录服读取金币的过程验证（NET_PW_EfficacyAccounts -> GameScoreInfo） ##########"
for acc in 13800138000 13800138001 13800138002; do
  sqlq "SET NOCOUNT ON; DECLARE @e nvarchar(255); EXEC THAccountsDB.dbo.NET_PW_EfficacyAccounts N'$acc', N'$MD5', N'127.0.0.1', @e OUTPUT; SELECT '$acc' AS acc, @e AS err"
done
echo "================ done $(date) ================"
