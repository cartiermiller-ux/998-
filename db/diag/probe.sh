#!/bin/bash
# 探测 SQL Server 就绪、sqlcmd、linked server provider 支持情况、Redis
set -u
SAPASS='MtRoot2026Xz9!'
echo "=== sqlcmd path ==="
docker exec mtmjhl-db sh -c 'ls -l /opt/mssql-tools18/bin/sqlcmd /opt/mssql-tools/bin/sqlcmd 2>/dev/null'
SQLCMD=$(docker exec mtmjhl-db sh -c 'test -x /opt/mssql-tools18/bin/sqlcmd && echo /opt/mssql-tools18/bin/sqlcmd || echo /opt/mssql-tools/bin/sqlcmd')
echo "using $SQLCMD"
sqlq() { docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -b -Q "$1"; }
echo "=== version ==="
sqlq "SELECT @@VERSION" || echo "SQL NOT READY"
echo "=== existing linked servers ==="
sqlq "SELECT name, product, provider, data_source FROM sys.servers WHERE is_linked=1"

try_provider() {
  local prov="$1"
  echo "----- provider $prov -----"
  sqlq "IF EXISTS (SELECT 1 FROM sys.servers WHERE name='TESTLINK') BEGIN EXEC sp_dropserver @server='TESTLINK', @droplogins='droplogins'; END" >/dev/null 2>&1
  out=$(docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -Q "EXEC master.dbo.sp_addlinkedserver @server='TESTLINK', @srvproduct='TEST', @provider='$prov', @datasrc='(LOCAL)', @catalog='master'" 2>&1)
  rc=$?
  echo "addlinkedserver rc=$rc out=$out"
  [ $rc -ne 0 ] && return
  out2=$(docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -Q "SELECT * FROM OPENQUERY(TESTLINK, 'SELECT 1 AS x')" 2>&1)
  rc2=$?
  echo "openquery rc=$rc2 out=$out2"
  sqlq "EXEC sp_dropserver @server='TESTLINK', @droplogins='droplogins'" >/dev/null 2>&1
}
for p in SQLNCLI SQLNCLI11 MSOLEDBSQL MSDASQL ODBC; do try_provider "$p"; done

echo "=== redis ping ==="
docker exec mtmjhl-redis redis-cli -a filePass ping 2>/dev/null
docker exec mtmjhl-redis redis-cli -a filePass info server 2>/dev/null | head -3
echo "=== mem ==="; free -m | head -2
