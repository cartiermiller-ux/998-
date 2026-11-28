#!/bin/bash
# 蒙特麻将胡了 全栈验证脚本（可重复执行）
# 用法: bash verify.sh   （在服务器 /www/docker/mtmjhl 下执行）
cd "$(dirname "$0")" || exit 1
PASS=0; FAIL=0
ok()   { echo "  [OK]   $*"; PASS=$((PASS+1)); }
bad()  { echo "  [FAIL] $*"; FAIL=$((FAIL+1)); }
warn() { echo "  [WARN] $*"; }
hdr()  { echo; echo "======== $* ========"; }

SA='MtRoot2026Xz9!'
SQL() { docker exec mtmjhl-db /opt/mssql-tools18/bin/sqlcmd -S 127.0.0.1 -U sa -P "$SA" -C -h -1 -W -Q "$1" 2>&1; }

# 兼容调试期容器名（mtmjhl-servers-live / mtmjhl-servers）
SRV=""
for c in mtmjhl-servers mtmjhl-servers-live; do
  if docker inspect "$c" >/dev/null 2>&1; then SRV=$c; break; fi
done

hdr "1. 容器状态"
for c in mtmjhl-db mtmjhl-redis mtmjhl-web mtmjhl-static; do
  st=$(docker inspect -f '{{.State.Status}}' "$c" 2>/dev/null)
  if [ "$st" = "running" ]; then ok "$c running"; else bad "$c status=$st"; fi
done
if [ -n "$SRV" ]; then ok "$SRV running ($(docker inspect -f '{{.State.Status}}' $SRV))"; else bad "servers 容器不存在"; fi

hdr "2. 数据库（SQL Server 172.29.0.10:1433）"
for db in THAccountsDB THTreasureDB THPlatformDB THRecordDB THLogDB; do
  n=$(SQL "SET NOCOUNT ON; SELECT COUNT(*) FROM [$db].sys.tables" | head -1 | tr -d ' \r')
  if [ -n "$n" ] && [ "${n:-0}" -ge 2 ] 2>/dev/null; then ok "$db tables=$n"; else bad "$db tables=$n"; fi
done
acc=$(SQL "SET NOCOUNT ON; SELECT COUNT(*) FROM THAccountsDB.dbo.AccountsInfo" | head -1 | tr -d ' \r')
ok "AccountsInfo rows=$acc"
test_acc=$(SQL "SET NOCOUNT ON; SELECT Accounts FROM THAccountsDB.dbo.AccountsInfo WHERE Accounts='13800138000'" | head -1 | tr -d ' \r')
[ "$test_acc" = "13800138000" ] && ok "测试账号 13800138000 存在" || bad "测试账号缺失"
ls_count=$(SQL "SET NOCOUNT ON; SELECT COUNT(*) FROM sys.servers WHERE is_linked=1" | head -1 | tr -d ' \r')
[ "${ls_count:-0}" -ge 5 ] 2>/dev/null && ok "linked servers=$ls_count" || bad "linked servers=$ls_count"

hdr "3. Redis（172.29.0.11:6379）"
rpong=$(docker exec mtmjhl-redis redis-cli -a filePass --no-auth-warning ping 2>/dev/null)
[ "$rpong" = "PONG" ] && ok "redis PING=PONG" || bad "redis PING=$rpong"
dbsize=$(docker exec mtmjhl-redis redis-cli -a filePass --no-auth-warning dbsize 2>/dev/null | tr -d '\r')
[ "${dbsize:-0}" -gt 1000 ] 2>/dev/null && ok "redis dbsize=$dbsize" || bad "redis dbsize=$dbsize"
roomcfg=$(docker exec mtmjhl-redis redis-cli -a filePass --no-auth-warning --scan --pattern 'RoomCfg:*' 2>/dev/null | head -1)
[ -n "$roomcfg" ] && ok "RoomCfg key 抽样存在: $roomcfg" || bad "RoomCfg key 不存在"

hdr "4. JeeSite 后台（宿主 8095 -> 19777）"
code=$(curl -s -o /tmp/verify_web.html -w '%{http_code}' --max-time 10 -L http://127.0.0.1:8095/a/login)
if [ "$code" = "200" ]; then ok "后台登录页 HTTP 200"; else bad "后台登录页 HTTP $code"; fi
grep -qiE '<title>[^<]*登录' /tmp/verify_web.html 2>/dev/null && ok "后台页面标题含「登录」" || warn "后台页面内容未识别"

hdr "5. 静态资源（宿主 8096）"
for u in / /download/update/update_version.txt /download/update/game_mjhl.html /download/update/game_mjhl.zip /download/updatePc/update_version.txt; do
  code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 "http://127.0.0.1:8096$u")
  [ "$code" = "200" ] && ok "static $u -> 200" || bad "static $u -> $code"
done
size=$(curl -sI --max-time 10 http://127.0.0.1:8096/download/update/game_mjhl.zip | awk -F': ' '/[Cc]ontent-[Ll]ength/{print $2}' | tr -d '\r')
ok "game_mjhl.zip size=$size"

hdr "6. 服务端（Wine 容器）监听端口"
LISTEN=""
if [ -n "$SRV" ]; then
  LISTEN=$(docker exec "$SRV" sh -c 'ss -lnt 2>/dev/null' 2>/dev/null | awk 'NR>1{print $4}' | sed 's/.*://' | sort -n | tr '\n' ' ')
fi
[ -z "$LISTEN" ] && LISTEN=$(ss -lnt 2>/dev/null | awk 'NR>1{print $4}' | sed 's/.*://' | sort -n | tr '\n' ' ')
echo "  端口列表: $LISTEN"
for p in 18400 18420 8410 8411 8550; do
  echo " $LISTEN " | grep -q " $p " && ok "监听 $p" || bad "未监听 $p"
done
for p in 10066 10045 10046 10005; do
  echo " $LISTEN " | grep -q " $p " && ok "监听游戏服端口 $p" || warn "游戏服端口 $p 未监听（GameServer 未启动）"
done

hdr "7. 公网端口连通性（宿主机本机回环 TCP）"
for p in 18400 18420 8410 8411 8550 8095 8096; do
  if timeout 3 bash -c "echo > /dev/tcp/127.0.0.1/$p" 2>/dev/null; then ok "TCP 127.0.0.1:$p 可连"; else bad "TCP 127.0.0.1:$p 不可连"; fi
done

hdr "8. 服务端日志摘要"
LOGDIR=log/servers
for f in "$LOGDIR"/centre.log "$LOGDIR"/login.log "$LOGDIR"/hall.log "$LOGDIR"/game.log; do
  [ -f "$f" ] || continue
  echo "  --- $(basename "$f") (tail 2) ---"
  tail -2 "$f" | cut -c1-300 | sed 's/^/    /'
done
grep -a "大厅服注册成功" "$LOGDIR"/centre.log 2>/dev/null | tail -1 | sed 's/^/  注册: /'
grep -a "开始监听客户端连接" "$LOGDIR"/login.log 2>/dev/null | tail -1 | cut -c1-200 | sed 's/^/  登录: /'

hdr "9. 资源占用"
docker stats --no-stream --format '  {{.Name}}  mem={{.MemUsage}}  cpu={{.CPUPerc}}' 2>/dev/null | grep mtmjhl
free -m | head -2 | sed 's/^/  /'
df -h /www | tail -1 | sed 's/^/  /'

echo
echo "======== 结果: PASS=$PASS FAIL=$FAIL ========"
[ "$FAIL" -eq 0 ] && echo "ALL CHECKS PASSED" || echo "SOME CHECKS FAILED (见上面 [FAIL]/[WARN] 说明)"
