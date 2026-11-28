#!/bin/bash
# 给 JeeSite background 站点打补丁（幂等）
# 用法: patch_webapp.sh <webapp_root>
set -u
ROOT=${1:-/usr/local/tomcat/webapps/ROOT}
P="$ROOT/WEB-INF/classes/jeesite.properties"
if [ ! -f "$P" ]; then echo "ERROR: missing $P"; exit 1; fi

echo "== patch $P =="
grep -q '^jdbc.url=' "$P" && echo "before: $(grep '^jdbc.url=' "$P")"
sed -i -E \
  -e 's#^jdbc\.url=.*#jdbc.url=jdbc:jtds:sqlserver://172.29.0.10:1433/THTreasureDB#' \
  -e 's#^jdbc\.username=.*#jdbc.username=sa#' \
  -e 's#^jdbc\.password=.*#jdbc.password=MtRoot2026Xz9!#' \
  -e 's#^redis\.host=.*#redis.host=172.29.0.11#' \
  -e 's#^redis\.port=.*#redis.port=6379#' \
  -e 's#^redis\.filepass=.*#redis.filepass=filePass#' \
  "$P"
echo "after:"
grep -E '^(jdbc\.(url|username|password)|redis\.(host|port|filepass))=' "$P"

# ---- spring-context-jedis.xml: JedisPool 增加 timeout/password 参数 ----
J="$ROOT/WEB-INF/classes/spring-context-jedis.xml"
if [ -f "$J" ]; then
  if ! grep -q 'redis.filepass' "$J"; then
    echo "== patch $J (add password) =="
    cp -n "$J" "$J.orig" 2>/dev/null || true
    # 在 index="2" 参数行后插入 index=3 timeout 与 index=4 password
    if grep -q 'constructor-arg index="2"' "$J"; then
      sed -i -E '/<constructor-arg index="2"/a\		<constructor-arg index="3" value="2000" type="int" />\n\t\t<constructor-arg index="4" value="${redis.filepass}" />' "$J"
    fi
    sed -n '1,60p' "$J" | sed -n '/jedisPool/,/bean>/p'
  else
    echo "== $J already patched =="
  fi
fi

# ---- log4j 输出到 /app/log（compose 挂载目录） ----
L="$ROOT/WEB-INF/classes/log4j.properties"
if [ -f "$L" ]; then
  echo "== patch $L =="
  sed -i -E 's#^log4j\.appender\.RollingFile\.File=.*#log4j.appender.RollingFile.File=/app/log/jeesite/jeesite.log#' "$L"
  grep 'RollingFile.File' "$L"
fi

echo "== done =="
