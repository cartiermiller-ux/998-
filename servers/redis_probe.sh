#!/bin/bash
R() { docker exec mtmjhl-redis redis-cli -a filePass "$@" 2>/dev/null; }
echo "=== Redis ServerInfo:3400* (麻将胡了 KindID 3400) ==="
for k in $(R --scan --pattern 'ServerInfo:3400*' --count 500 | tr -d '\r'); do
  echo "--- $k"
  R hgetall "$k"
done
echo "=== Redis ServerInfo:3040* (玛丽水果机) ==="
for k in $(R --scan --pattern 'ServerInfo:3040*' --count 500 | tr -d '\r' | head -2); do
  echo "--- $k"
  R hgetall "$k"
done
echo "=== RoomCfg:3400* ==="
for k in $(R --scan --pattern 'RoomCfg:3400*' --count 500 | tr -d '\r' | head -2); do
  echo "--- $k"
  R hgetall "$k"
done
echo "=== all redis key prefixes (first 8 chars) ==="
R --scan --count 5000 | sed 's/:.*//' | sort | uniq -c | sort -rn | head -30
echo "=== THPlatformDB.DataBaseInfo ==="
docker exec mtmjhl-db bash -lc "/opt/mssql-tools18/bin/sqlcmd -S localhost -U sa -P 'MtRoot2026Xz9!' -C -W -s '|' -Q \"set nocount on; select * from THPlatformDB.dbo.DataBaseInfo\"" 2>&1 | head -20
echo "=== THPlatformDB.GameGameItem columns+sample ==="
docker exec mtmjhl-db bash -lc "/opt/mssql-tools18/bin/sqlcmd -S localhost -U sa -P 'MtRoot2026Xz9!' -C -W -s '|' -Q \"set nocount on; select top 5 * from THPlatformDB.dbo.GameGameItem\"" 2>&1 | head -15
