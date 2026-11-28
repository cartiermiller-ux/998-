#!/bin/bash
# 检查上传进度 / 服务状态
echo "=== upload sources ==="
ls -l /www/docker/mtmjhl/sources/ 2>/dev/null | grep -E 'server.zip|tools.zip|_part_server' | head -20
echo "server.zip=$(stat -c%s /www/docker/mtmjhl/sources/server.zip 2>/dev/null) target=300423738"
echo "=== disk ==="; df -h /www | tail -1
echo "=== mem ==="; free -m | head -2
echo "=== docker ps mtmjhl ==="; docker ps -a --format '{{.Names}} {{.Status}} {{.Image}} {{.Ports}}' | grep mtmjhl || true
echo "=== mssql log ==="; docker logs --tail 15 mtmjhl-db 2>/dev/null || true
