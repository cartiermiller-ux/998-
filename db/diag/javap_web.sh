#!/bin/bash
# 用 JDK 反编译 webapp 的 JeeSite 类，确认密码规则/验证码逻辑
set -u
W=/www/docker/mtmjhl/web/webapp
CP=$W/WEB-INF/classes
OUT=/www/docker/mtmjhl/log/meta/javap.txt
mkdir -p /www/docker/mtmjhl/log/meta
exec > >(tee -a "$OUT") 2>&1
echo "================ javap $(date) ================"
docker run --rm -v "$W:$W" maven:3.8.6-jdk-8 bash -c "
set -x
ls $CP/com/thinkgem/jeesite/modules/sys/security/ 2>/dev/null
ls $CP/com/thinkgem/jeesite/modules/sys/service/ 2>/dev/null
javap -p -classpath $CP com.thinkgem.jeesite.modules.sys.service.SystemService 2>&1 | grep -iE 'entrypt|validate|password|salt'
javap -p -classpath $CP com.thinkgem.jeesite.common.utils.Digests 2>&1 | head -40
javap -p -classpath $CP com.thinkgem.jeesite.common.utils.Encodes 2>&1 | grep -iE 'encodeHex|decodeHex'
javap -p -c -classpath $CP com.thinkgem.jeesite.modules.sys.security.SystemAuthorizingRealm 2>&1 | grep -A40 -iE 'doCredentialsMatch|entryptPassword' | head -120
javap -p -c -classpath $CP com.thinkgem.jeesite.modules.sys.service.SystemService 2>&1 | grep -A60 'entryptPassword' | head -150
" 2>&1
echo "================ javap done $(date) ================"
