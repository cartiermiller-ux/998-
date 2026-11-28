#!/bin/bash
docker rm -f mtmjhl-allreg 2>/dev/null && echo "killed allreg" || echo "no allreg"
echo "=== containers after ==="
docker ps --format "{{.Names}}|{{.Status}}" | grep -E "mtmjhl" | head -8
