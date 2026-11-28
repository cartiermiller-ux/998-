#!/bin/bash
# =============================================================================
# JeeSite 后台管理员密码重置（thinkge）
#   密码规则（反编译 SystemService.entryptPassword 确认）：
#     stored = hex(salt 8字节) + hex(SHA1^1024(明文, salt))  —— 56 hex
#     Shiro 侧 HashedCredentialsMatcher("SHA-1", 1024) 比对
#   ★关键坑：JeeSite 用 ehcache 缓存 user 对象，直接改 DB 后旧密码仍会生效，
#     必须重启 mtmjhl-web 容器清缓存。
#   用法: ./reset_admin_pw.sh [明文密码] [登录名]
# =============================================================================
set -u
PLAIN=${1:-MtAdmin2026!}
LOGIN=${2:-thinkge}
SAPASS='MtRoot2026Xz9!'
SQLCMD=/opt/mssql-tools18/bin/sqlcmd
BASE=http://127.0.0.1:8095

echo "=== 1) 计算 JeeSite 哈希 ==="
H=$(python2 - "$PLAIN" <<'PYEOF'
import sys, hashlib, os, binascii
plain = sys.argv[1].encode()
salt = os.urandom(8)
h = hashlib.sha1(salt + plain).digest()
for _ in range(1023):
    h = hashlib.sha1(h).digest()
print(binascii.hexlify(salt) + binascii.hexlify(h))
PYEOF
)
echo "login_name=$LOGIN  plain=$PLAIN  hash=$H"

echo "=== 2) 更新 sys_user ==="
docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -W -Q "SET NOCOUNT ON;
UPDATE THTreasureDB.dbo.sys_user SET password='$H', login_flag='1', del_flag='0' WHERE login_name='$LOGIN';
SELECT id, login_name, name, password, login_flag, del_flag FROM THTreasureDB.dbo.sys_user WHERE login_name='$LOGIN'"

echo "=== 3) 重启 mtmjhl-web（清 ehcache 用户缓存，必须！） ==="
docker restart mtmjhl-web >/dev/null
for i in $(seq 1 80); do
  code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 "$BASE/a/login" 2>/dev/null)
  [ "$code" = "200" ] && { echo "web ready after ${i} polls (/a/login=200)"; break; }
  sleep 3
done
echo "RESULT: admin 密码已重置为 '$PLAIN'（登录名 $LOGIN），容器已重启清缓存"
