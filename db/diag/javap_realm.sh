#!/bin/bash
# 反编译 JeeSite 认证链路，查明登录密码比对方式 + 前端是否 md5
set -u
W=/www/docker/mtmjhl/web/webapp
CP=$W/WEB-INF/classes
OUT=/www/docker/mtmjhl/log/meta/javap2.txt
mkdir -p /www/docker/mtmjhl/log/meta
exec > >(tee -a "$OUT") 2>&1
echo "================ javap2 $(date) ================"
docker run --rm -v "$W:$W" maven:3.8.6-jdk-8 bash -c "
javap -p -classpath $CP com.thinkgem.jeesite.modules.sys.security.SystemAuthorizingRealm
echo '-----c realm-----'
javap -p -c -classpath $CP com.thinkgem.jeesite.modules.sys.security.SystemAuthorizingRealm | head -200
echo '-----doCredentialsMatch in AuthorizingRealm interface?-----'
javap -p -classpath $CP com.thinkgem.jeesite.modules.sys.security.FormAuthenticationFilter
javap -p -c -classpath $CP com.thinkgem.jeesite.modules.sys.security.FormAuthenticationFilter | head -160
" 2>&1
echo "================ login page static js ================"
grep -rn "md5\|sha1\|password" "$W/static" 2>/dev/null | grep -iE 'md5|sha1' | head -20
echo "================ login.jsp ================"
sed -n '1,120p' "$W/WEB-INF/views/modules/sys/sysLogin.jsp" 2>/dev/null || find "$W" -name 'sysLogin.jsp' -o -name 'login.jsp' | head
echo "================ done $(date) ================"
