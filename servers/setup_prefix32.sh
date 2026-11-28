#!/bin/bash
# ============================================================================
# 重建 GameServer 用 win32 prefix（WINEARCH=win32）
#
# 当前实现状态（2026-11-18）：
#   GameServer 能启动 GUI、MFC/VC 运行库正常、SQL Server 连接与存储过程执行已验证通过
#   （builtin odbc32 + i386 FreeTDS 路径，TDSDUMP 见 GAMESERVER-NOTES.md），
#   最后卡在 Wine builtin odbc32 的 API 缺陷（SQLGetDiagFieldW/SQLSetConnectAttr 109）。
#   本脚本复刻"已打通的运行环境"；GameServer 完全可用前不要打开正式 GAME_SERVER_IDS。
#
# 用法: bash setup_prefix32.sh [prefix-dir]   (默认 /opt/servers/wineprefix32)
# 需要 mtmjhl-servers:latest 镜像（含 winetricks/Xvfb；dpkg i386 架构已启用）与网络
# ============================================================================
set -u
P32=${1:-/opt/servers/wineprefix32}
export HOME=/root
export DISPLAY=:99
export WINEARCH=win32
export WINEPREFIX=$P32
export WINEDLLOVERRIDES="mscoree,mshtml="
export WINEDEBUG=${WINEDEBUG:--all}
if ! xdpyinfo -display :99 >/dev/null 2>&1; then
  Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/tmp/xvfb.log 2>&1 &
  sleep 1
fi
echo "=== 1) create win32 prefix ==="
rm -rf "$P32"
timeout 300 wineboot -u 2>&1 | tail -5
wineserver -w 2>/dev/null; wineserver -k 2>/dev/null; sleep 1
echo "=== 2) vcrun2022 (32-bit mfc140u/msvcp140/vcruntime140) ==="
timeout 600 winetricks -q vcrun2022 2>&1 | tail -8
wineserver -w 2>/dev/null
echo "=== 3) mdac28 (ADO + SQLOLEDB + MSDASQL) ==="
timeout 600 winetricks -q mdac28 2>&1 | tail -20
wineserver -w 2>/dev/null; wineserver -k 2>/dev/null; sleep 1
echo "=== 4) register native MDAC dlls (from standard paths) ==="
for d in \
  'C:\Program Files\Common Files\System\ADO\msado15.dll' \
  'C:\Program Files\Common Files\System\OLE DB\msdaps.dll' \
  'C:\Program Files\Common Files\System\OLE DB\oledb32.dll' \
  'C:\Program Files\Common Files\System\OLE DB\msdasql.dll' \
  'C:\Program Files\Common Files\System\OLE DB\msdaosp.dll' \
  'C:\Program Files\Common Files\System\OLE DB\sqloledb.dll' ; do
  wine 'C:\windows\system32\regsvr32.exe' /s "$d" 2>&1 | tail -1
done
wineserver -w 2>/dev/null
echo "=== 5) i386 unixODBC + FreeTDS（Wine 32 位进程只能加载 i386 .so） ==="
apt-get update -qq >/dev/null 2>&1
apt-get install -y -qq unixodbc:i386 tdsodbc:i386 libodbc2:i386 unixodbc tdsodbc >/dev/null 2>&1
ls -la /usr/lib/i386-linux-gnu/odbc/libtdsodbc.so
cat > /etc/odbcinst.ini <<'EOF'
[FreeTDS]
Description=FreeTDS 32-bit
Driver=/usr/lib/i386-linux-gnu/odbc/libtdsodbc.so
EOF
cat > /etc/odbc.ini <<'EOF'
[172.29.0.10,1433]
Driver=FreeTDS
Server=172.29.0.10
Port=1433
TDS_Version=7.4
ClientCharset=UTF-8
Database=THPlatformDB
EOF
# 注意：Wine builtin odbc32 会忽略 Initial Catalog，因此 DSN 里 Database 写死一个库（当前 THPlatformDB）
echo "=== 6) sanity ==="
ls -la "$P32/drive_c/windows/system32/msado15.dll" "$P32/drive_c/windows/system32/mfc140u.dll" 2>&1
wine 'C:\windows\system32\reg.exe' query 'HKCR\SQLOLEDB.1\CLSID' 2>&1 | head -5
wineserver -k 2>/dev/null
echo "=== PREFIX32 SETUP DONE ==="
