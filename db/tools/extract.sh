#!/bin/bash
# server.zip 就绪后：校验大小 → 解压到 sources/extract → 分发 bak/webapp → 打印清单
set -u
SRC=/www/docker/mtmjhl/sources
TARGET_SIZE=300423738
EX=$SRC/extract
ZIP=$SRC/server.zip

sz=$(stat -c%s "$ZIP" 2>/dev/null || echo 0)
echo "server.zip size=$sz target=$TARGET_SIZE"
if [ "$sz" != "$TARGET_SIZE" ]; then echo "NOT READY (uploading)"; exit 1; fi

echo "=== zip top-level structure ==="
unzip -l "$ZIP" | head -25
echo "=== unzip ==="
mkdir -p "$EX"
unzip -o -q "$ZIP" -d "$EX"
echo "rc=$?"

echo "=== extracted tree (top 2 levels) ==="
find "$EX" -maxdepth 3 -type d | head -40

# 定位 mtmjhl 服务端根目录（含 hp / db / Tomcat 8.0 的那层）
ROOT=$(find "$EX" -maxdepth 4 -type d -name 'hp' 2>/dev/null | head -1)
if [ -z "$ROOT" ]; then
  ROOT=$(find "$EX" -maxdepth 4 -type d -name 'mtmjhl' 2>/dev/null | head -1)
fi
echo "ROOT=$ROOT"
if [ -z "$ROOT" ]; then echo "ERROR: cannot locate server root"; exit 1; fi
ROOT=$(dirname "$ROOT")   # hp 的上级
echo "SERVER_ROOT=$ROOT"

echo "=== distribute db bak ==="
mkdir -p /www/docker/mtmjhl/db/bak
if [ -d "$ROOT/db" ]; then
  cp -f "$ROOT"/db/*.bak /www/docker/mtmjhl/db/bak/ 2>/dev/null
fi
ls -l /www/docker/mtmjhl/db/bak/

echo "=== distribute webapp ==="
WEBAPP_SRC=""
for cand in "$ROOT/Tomcat 8.0/webapps/background" "$ROOT"/*/webapps/background; do
  [ -d "$cand" ] && WEBAPP_SRC="$cand" && break
done
echo "WEBAPP_SRC=$WEBAPP_SRC"
if [ -n "$WEBAPP_SRC" ]; then
  rm -rf /www/docker/mtmjhl/web/webapp
  cp -a "$WEBAPP_SRC" /www/docker/mtmjhl/web/webapp
  du -sh /www/docker/mtmjhl/web/webapp
  ls /www/docker/mtmjhl/web/webapp | head
fi

echo "=== redis dump.rdb check ==="
ls -l "$ROOT/Redis/dump.rdb" 2>/dev/null; md5sum /www/docker/mtmjhl/db/redis/dump.rdb 2>/dev/null

echo "=== disk ==="; df -h /www | tail -1
echo "=== ALL DISTRIBUTED ==="
