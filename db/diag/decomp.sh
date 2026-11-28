#!/bin/bash
# 用 CFR 反编译 UserUtils / SystemAuthorizingRealm，查明 getMenuList NPE 根因
set -u
W=/www/docker/mtmjhl/web/webapp
OUT=/www/docker/mtmjhl/log/meta/decomp
mkdir -p "$OUT"
exec > >(tee -a "$OUT/cfr.log") 2>&1
echo "================ cfr $(date) ================"
if [ ! -f /tmp/cfr.jar ]; then
  echo "--- download cfr ---"
  curl -sSL --max-time 60 -o /tmp/cfr.jar https://repo1.maven.org/maven2/org/benf/cfr/0.152/cfr-0.152.jar || {
    curl -sSL --max-time 60 -o /tmp/cfr.jar https://repo.maven.apache.org/maven2/org/benf/cfr/0.152/cfr-0.152.jar; }
fi
ls -l /tmp/cfr.jar; md5sum /tmp/cfr.jar
docker run --rm -v /tmp:/tmp:ro -v "$W:$W:ro" -v "$OUT:$OUT" maven:3.8.6-jdk-8 bash -c "
cd $OUT
java -jar /tmp/cfr.jar $W/WEB-INF/classes/com/thinkgem/jeesite/modules/sys/utils/UserUtils.class --comments false > UserUtils.java 2>cfr_err1.txt || cat cfr_err1.txt | head -5
java -jar /tmp/cfr.jar $W/WEB-INF/classes/com/thinkgem/jeesite/modules/sys/security/SystemAuthorizingRealm.class --comments false > SystemAuthorizingRealm.java 2>cfr_err2.txt || cat cfr_err2.txt | head -5
ls -la
" 2>&1
echo "########## UserUtils.getMenuList / getPrincipal / getUser 源码 ##########"
sed -n '1,50p' "$OUT/UserUtils.java"
echo '...'
grep -n "getMenuList\|getPrincipal()\|static User getUser\|static Object getCache\|getSession()" "$OUT/UserUtils.java" | head -30
echo "--- getMenuList 源码 ---"
awk '/public static List<Menu> getMenuList|public static java.util.List<Menu> getMenuList/{f=1} f{print} f&&/^\t}/{exit}' "$OUT/UserUtils.java" | head -40
echo "--- getPrincipal 源码 ---"
awk '/getPrincipal\(\) *\{/{f=1} f{print} f&&/^\t}/{exit}' "$OUT/UserUtils.java" | head -30
echo "--- getUser 源码 ---"
awk '/ static User getUser\(\)/{f=1} f{print} f&&/^\t}/{exit}' "$OUT/UserUtils.java" | head -25
echo "--- getSession 源码 ---"
awk '/ static Session getSession\(\)/{f=1} f{print} f&&/^\t}/{exit}' "$OUT/UserUtils.java" | head -20
echo "--- getCache 源码 ---"
awk '/static Object getCache/{f=1} f{print} f&&/^\t}/{exit}' "$OUT/UserUtils.java" | head -30
echo "########## SystemAuthorizingRealm.doGetAuthorizationInfo 源码 ##########"
awk '/doGetAuthorizationInfo/{f=1} f{print} f&&/^\t}/{c++; if(c>=2)exit}' "$OUT/SystemAuthorizingRealm.java" | head -90
echo "================ done $(date) ================"
