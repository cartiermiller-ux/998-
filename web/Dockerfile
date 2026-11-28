# mtmjhl-web: JeeSite 后台（Tomcat 8.5 + JRE 8，Linux 容器）
# 构建：docker build -t mtmjhl-web:latest /www/docker/mtmjhl/web
FROM tomcat:8.5-jre8

ENV TZ=Asia/Shanghai \
    LANG=C.UTF-8 \
    CATALINA_OPTS="-Xms128m -Xmx512m -Dfile.encoding=UTF-8 -Duser.timezone=Asia/Shanghai -Djava.awt.headless=true" \
    JAVA_OPTS="-Xms128m -Xmx512m -Dfile.encoding=UTF-8 -Duser.timezone=Asia/Shanghai -Djava.awt.headless=true"

# 日志目录（compose 会挂载 ./log/web:/app/log）
RUN mkdir -p /app/log /app/log/jeesite && rm -rf /usr/local/tomcat/webapps/* /usr/local/tomcat/logs && ln -sfn /app/log /usr/local/tomcat/logs

# 站点配置（Connector 19777 / UTF-8）
COPY conf/server.xml /usr/local/tomcat/conf/server.xml

# JeeSite 站点（已由 patch_webapp.sh 打过补丁）
COPY webapp/ /usr/local/tomcat/webapps/ROOT/

# 保留补丁脚本，便于容器内复查（幂等）
COPY patch_webapp.sh /usr/local/bin/patch_webapp.sh
RUN chmod +x /usr/local/bin/patch_webapp.sh

EXPOSE 19777
CMD ["catalina.sh", "run"]
