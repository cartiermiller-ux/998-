#!/bin/bash
# =============================================================================
# 还原 5 个网狐数据库到 mtmjhl-db（可重复执行）
#   用法: ./restore.sh [备份目录，默认 /www/docker/mtmjhl/db/bak]
#   前提: 容器 mtmjhl-db 已启动（docker-run.sh db），备份目录内 5 个 .bak
# =============================================================================
set -u
SAPASS='MtRoot2026Xz9!'
BAKDIR=${1:-/www/docker/mtmjhl/db/bak}
DBS="THAccountsDB THTreasureDB THPlatformDB THRecordDB THLogDB"
LOG=/www/docker/mtmjhl/log/restore.log
mkdir -p /www/docker/mtmjhl/log
exec > >(tee -a "$LOG") 2>&1
echo "================ restore $(date) ================"

SQLCMD=""
for p in /opt/mssql-tools18/bin/sqlcmd /opt/mssql-tools/bin/sqlcmd; do
  if docker exec mtmjhl-db test -x "$p" 2>/dev/null; then SQLCMD="$p"; break; fi
done
[ -z "$SQLCMD" ] && { echo "ERROR: sqlcmd not found in mtmjhl-db"; exit 1; }
echo "sqlcmd=$SQLCMD  bakdir=$BAKDIR"
sqlq()  { docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -l 10 -b -Q "$1"; }
sqlraw(){ docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -h -1 -W -s '|' -Q "SET NOCOUNT ON; $1"; }

echo "--- 等待 SQL Server 就绪 ---"
ok=0
for i in $(seq 1 60); do
  if sqlq "SELECT 1" >/dev/null 2>&1; then ok=1; echo "SQL ready (${i} poll)"; break; fi
  sleep 3
done
[ "$ok" != 1 ] && { echo "ERROR: SQL Server not ready"; docker logs --tail 40 mtmjhl-db; exit 1; }
sqlq "SELECT @@VERSION"
sqlq "SELECT SERVERPROPERTY('ProductLevel') AS level, SERVERPROPERTY('Edition') AS edition"

for db in $DBS; do
  bak=$BAKDIR/$db.bak
  [ -f "$bak" ] || { echo "SKIP $db: $bak missing"; continue; }
  # 容器内 /bak 映射（compose 挂载 ./db/bak:/bak:ro），若备份不在该目录则 docker cp 进容器
  inbak=/bak/$db.bak
  if ! docker exec mtmjhl-db test -f "$inbak"; then
    docker cp "$bak" "mtmjhl-db:/tmp/$db.bak"; inbak=/tmp/$db.bak
  fi
  echo "===== $db ($inbak) ====="
  echo "--- RESTORE HEADERONLY（源库版本/备份时间）---"
  sqlq "RESTORE HEADERONLY FROM DISK='$inbak'" | head -5
  echo "--- RESTORE FILELISTONLY ---"
  rows=$(sqlraw "RESTORE FILELISTONLY FROM DISK='$inbak'" | sed '/^$/d')
  echo "$rows"
  moves=""; i=0
  while IFS='|' read -r logical physical ftype rest; do
    logical=$(echo "$logical" | sed -e 's/^[[:space:]]*//' -e 's/[[:space:]]*$//')
    ftype=$(echo "$ftype" | sed -e 's/^[[:space:]]*//' -e 's/[[:space:]]*$//')
    [ -z "$logical" ] && continue
    # FileType: D=数据文件(0)，L=日志文件(1)；兼容数字形式
    case "$ftype" in
      L|2|1) target="/var/opt/mssql/data/${db}_log.ldf" ;;
      *)     i=$((i+1)); if [ $i -eq 1 ]; then target="/var/opt/mssql/data/${db}.mdf"; else target="/var/opt/mssql/data/${db}_${i}.ndf"; fi ;;
    esac
    moves="$moves, MOVE '$logical' TO '$target'"
  done <<< "$rows"
  echo "moves: $moves"
  sqlq "IF DB_ID('$db') IS NOT NULL BEGIN ALTER DATABASE [$db] SET SINGLE_USER WITH ROLLBACK IMMEDIATE; DROP DATABASE [$db]; END"
  sqlq "RESTORE DATABASE [$db] FROM DISK='$inbak' WITH REPLACE, STATS=10 $moves"
  echo "restore rc=$?"
done

echo "===== 验收：库状态与表数量 ====="
sqlq "SET NOCOUNT ON; SELECT name, state_desc FROM sys.databases WHERE name LIKE 'TH%' ORDER BY name"
sqlq "SET NOCOUNT ON;
SELECT 'THAccountsDB' AS db, COUNT(*) AS tables FROM THAccountsDB.sys.tables
UNION ALL SELECT 'THTreasureDB', COUNT(*) FROM THTreasureDB.sys.tables
UNION ALL SELECT 'THPlatformDB', COUNT(*) FROM THPlatformDB.sys.tables
UNION ALL SELECT 'THRecordDB', COUNT(*) FROM THRecordDB.sys.tables
UNION ALL SELECT 'THLogDB', COUNT(*) FROM THLogDB.sys.tables"
echo "================ restore done $(date) ================"
