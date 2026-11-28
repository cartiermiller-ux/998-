#!/bin/bash
# 清理上传器产生的反斜杠文件名（Windows路径bug遗留）
set -u
cd /www/docker/mtmjhl/db || exit 1
for f in *\\*; do
  [ -e "$f" ] || continue
  echo "removing: $f"
  rm -f -- "$f"
done
echo "--- db dir ---"
ls -la /www/docker/mtmjhl/db/
echo "--- redis dir ---"
ls -la /www/docker/mtmjhl/db/redis/
echo "--- sql dir ---"
ls -la /www/docker/mtmjhl/db/sql/
