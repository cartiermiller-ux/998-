#!/bin/bash
# 在服务器 38.14.197.87 上把 /www/repo998 初始化为 git 仓库并分 3 次推送到 GitHub
LOG=/www/repo998-push.log
BASE=/www/repo998
exec >>"$LOG" 2>&1
echo ""
echo "================= $(date '+%F %T') START ================="

cd "$BASE" || { echo "no base dir"; exit 1; }

# --- SSH config for GitHub (deploy key) ---
mkdir -p /root/.ssh
if ! grep -q '^Host github.com' /root/.ssh/config 2>/dev/null; then
cat >> /root/.ssh/config <<'EOF'

Host github.com
  HostName github.com
  User git
  IdentityFile /root/.ssh/github_998
  IdentitiesOnly yes
  StrictHostKeyChecking no
  UserKnownHostsFile /root/.ssh/known_hosts_github
  BatchMode yes
EOF
chmod 600 /root/.ssh/config
fi

echo "--- git init ---"
rm -rf .git
git init
git config user.name 'cartiermiller-ux'
git config user.email 'cartier.miller@outlook.com'
git config core.quotepath false
git config core.compression 1
git config pack.threads 1
git config pack.windowMemory 32m
git config pack.window 10
git config core.bigFileThreshold 32m
git remote add origin git@github.com:cartiermiller-ux/998-.git
git checkout -b main 2>/dev/null || git symbolic-ref HEAD refs/heads/main

echo "--- stage split: move hp & static aside ---"
rm -rf /www/repo998_hp /www/repo998_static
[ -d servers/hp ] && mv servers/hp /www/repo998_hp
[ -d static ] && mv static /www/repo998_static

echo "--- commit 1: docs/config/scripts/web/db + servers(minus hp) ---"
git add -A
git commit -q -m 'init: 998麻将胡了（蒙特麻将胡了·网狐6603）容器化部署工程 —— 文档/编排/后台/数据库备份/脚本'
git push -u origin main
echo "--- push1 done: $(date '+%F %T') ---"

echo "--- commit 2: servers/hp 原厂服务端程序 ---"
mv /www/repo998_hp servers/hp
git add -A
git commit -q -m 'feat: 加入 servers/hp 原厂服务端程序（登录/大厅/中心服 + GameServer 及资源）'
git push origin main
echo "--- push2 done: $(date '+%F %T') ---"

echo "--- commit 3: static 客户端与热更资源 ---"
mv /www/repo998_static static
git add -A
git commit -q -m 'feat: 加入 static 客户端产物（PC/APK/IPA）与热更资源、下载站'
git push origin main
echo "--- push3 done: $(date '+%F %T') ---"

echo "--- summary ---"
git log --oneline | head -20
echo "--- remote refs ---"
git ls-remote origin
echo "================= $(date '+%F %T') DONE ================="
