#!/bin/bash
# 后台容器启动/重启（开发期用宿主机 webapp 绑定挂载，便于改配置）；幂等
set -u
BASE=/www/docker/mtmjhl
NET=mtmjhl-net
IMAGE=${IMAGE:-tomcat:8.5-jre8}

echo "=== 1) patch webapp ==="
bash $BASE/web/patch_webapp.sh $BASE/web/webapp

echo "=== 2) restart container ==="
docker rm -f mtmjhl-web >/dev/null 2>&1
mkdir -p $BASE/log/web/jeesite
docker run -d --name mtmjhl-web --hostname mtmjhl-web \
  --network $NET --ip 172.29.0.12 \
  --restart unless-stopped \
  -p 8095:19777 \
  -e TZ=Asia/Shanghai \
  -e LANG=C.UTF-8 \
  -e CATALINA_OUT=/app/log/catalina.out \
  -e CATALINA_OPTS="-Xms128m -Xmx512m -Dfile.encoding=UTF-8 -Duser.timezone=Asia/Shanghai -Djava.awt.headless=true" \
  -e JAVA_OPTS="-Xms128m -Xmx512m -Dfile.encoding=UTF-8 -Duser.timezone=Asia/Shanghai -Djava.awt.headless=true" \
  -v $BASE/web/webapp:/usr/local/tomcat/webapps/ROOT \
  -v $BASE/web/conf/server.xml:/usr/local/tomcat/conf/server.xml:ro \
  -v $BASE/log/web:/app/log \
  $IMAGE catalina.sh run
sleep 5
docker ps --filter name=mtmjhl-web --format '{{.Names}} {{.Status}} {{.Ports}}'
echo "=== 3) wait http ==="
for i in $(seq 1 40); do
  code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 http://127.0.0.1:8095/a/login 2>/dev/null)
  echo "poll $i: /a/login -> $code"
  [ "$code" = "200" ] && break
  sleep 3
done
echo "=== 4) logs tail ==="
docker logs mtmjhl-web 2>&1 | tail -40
echo "=== 5) catalina.out tail ==="
tail -40 /www/docker/mtmjhl/log/web/catalina.out 2>/dev/null
