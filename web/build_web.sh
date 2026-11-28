#!/bin/bash
# 构建 mtmjhl-web 最终镜像并以最终方式运行（不挂载 webapp，全部进镜像）
set -u
BASE=/www/docker/mtmjhl
NET=mtmjhl-net
echo "=== 0) 清理临时探针 JSP ==="
find $BASE/web/webapp -maxdepth 1 -name '_*.jsp' -print -delete 2>/dev/null
ls $BASE/web/webapp/*.jsp 2>/dev/null || echo "no jsp at webapp root (ok)"

echo "=== 1) docker build ==="
cd $BASE/web
docker build -t mtmjhl-web:latest . 2>&1 | tail -25
docker images | grep mtmjhl-web

echo "=== 2) 以最终方式运行（镜像内置 webapp） ==="
docker rm -f mtmjhl-web >/dev/null 2>&1
mkdir -p $BASE/log/web/jeesite
docker run -d --name mtmjhl-web --hostname mtmjhl-web \
  --network $NET --ip 172.29.0.12 \
  --restart unless-stopped \
  -p 8095:19777 \
  -e TZ=Asia/Shanghai \
  -e JAVA_OPTS='-Xms128m -Xmx512m -Dfile.encoding=UTF-8 -Duser.timezone=Asia/Shanghai' \
  -v $BASE/log/web:/app/log \
  mtmjhl-web:latest
sleep 5
docker ps --filter name=mtmjhl-web --format '{{.Names}} {{.Status}} {{.Image}} {{.Ports}}'

echo "=== 3) 等 HTTP ==="
for i in $(seq 1 80); do
  code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 http://127.0.0.1:8095/a/login 2>/dev/null)
  echo "poll $i: /a/login -> $code"
  [ "$code" = "200" ] && break
  sleep 3
done

echo "=== 4) 校验首页/登录页 ==="
curl -s -o /tmp/fin_login.html -w 'GET /a/login -> HTTP %{http_code} size=%{size_download}\n' http://127.0.0.1:8095/a/login
grep -oE '<title>[^<]*</title>|validateCodeServlet|loginForm' /tmp/fin_login.html | head -5
curl -s -o /tmp/fin_root.html -w 'GET / -> HTTP %{http_code}\n' http://127.0.0.1:8095/
echo "=== 5) 日志 ==="
docker logs mtmjhl-web 2>&1 | grep -E 'Server startup|dict load|ERROR|Exception' | tail -10
echo "=== 6) 容器 IP ==="
docker inspect mtmjhl-web --format 'IP={{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}'
echo "=== 7) 临时探针放入容器做登录 E2E（验证后删除） ==="
docker exec mtmjhl-web bash -c 'printf "<%%@ page contentType=\"text/plain;charset=UTF-8\" %%><%% Object c = session.getAttribute(\"validateCode\"); out.print(c == null ? \"NULL\" : c.toString()); %%>" > /usr/local/tomcat/webapps/ROOT/_captcha_probe.jsp'
bash /www/docker/mtmjhl/web/login_captcha_e2e.sh || true
docker exec mtmjhl-web rm -f /usr/local/tomcat/webapps/ROOT/_captcha_probe.jsp
echo "=== done ==="
