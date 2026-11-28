#!/bin/bash
# 精确定位 UserUtils.getMenuList NPE 行号 + 相关方法字节码
set -u
W=/www/docker/mtmjhl/web/webapp; CP=$W/WEB-INF/classes
echo "######## A) UserUtils 行号表 + 方法 ########"
docker run --rm -v "$W:$W" maven:3.8.6-jdk-8 bash -c "cd /tmp && javap -p -c -l -classpath $CP com.thinkgem.jeesite.modules.sys.utils.UserUtils > /tmp/uu.txt 2>&1; sed -n '/getMenuList/,/^  [a-z]/p' /tmp/uu.txt | head -200" 2>&1
echo
echo "######## B) getPrincipal / getUser / getCache / putCache ########"
docker run --rm -v "$W:$W" maven:3.8.6-jdk-8 bash -c "javap -p -c -classpath $CP com.thinkgem.jeesite.modules.sys.utils.UserUtils > /tmp/uu2.txt 2>&1; for m in getPrincipal getUser getCache putCache; do echo \"--- \$m ---\"; sed -n \"/ \$m(/,/^  [a-z]/p\" /tmp/uu2.txt | head -60; done" 2>&1
echo
echo "######## C) 第 2/3 个异常栈头 ########"
sed -n '85,110p;168,190p' /www/docker/mtmjhl/log/web/jeesite/jeesite.log
