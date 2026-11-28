#!/bin/bash
# 等 server.zip 上传完成（300423738 字节）后解压分发
EXPECT=300423738
for i in $(seq 1 150); do
  sz=$(stat -c%s /www/docker/mtmjhl/sources/server.zip 2>/dev/null || echo 0)
  echo "poll $i: server.zip=$sz / $EXPECT"
  if [ "$sz" = "$EXPECT" ]; then echo "READY"; break; fi
  sleep 3
done
sz=$(stat -c%s /www/docker/mtmjhl/sources/server.zip 2>/dev/null || echo 0)
if [ "$sz" != "$EXPECT" ]; then echo "TIMEOUT waiting upload (size=$sz)"; exit 1; fi
exec bash /www/docker/mtmjhl/db/extract.sh
