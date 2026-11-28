# JeeSite 后台（mtmjhl-web）部署说明

> 维护：db-web ｜ 更新时间：2026-11-18 01:25 ｜ 目录：`/www/docker/mtmjhl/web/`

## 1. 最终形态

| 项 | 值 |
|---|---|
| 镜像 | `mtmjhl-web:latest`（基于 `tomcat:8.5-jre8` 构建，354MB） |
| 容器名 | `mtmjhl-web` |
| 网络 | `mtmjhl-net` 固定 IP **172.29.0.12** |
| 端口 | 宿主 **8095** → 容器 **19777**（Tomcat Connector） |
| 访问 | 登录页 `http://38.14.197.87:8095/a/login`；根路径 `/` 302→`/a` |
| 日志 | 宿主 `/www/docker/mtmjhl/log/web/`（容器内 `/app/log`，`catalina.out`、`jeesite/jeesite.log`） |
| 内存参数 | `JAVA_OPTS=-Xms128m -Xmx512m -Dfile.encoding=UTF-8 -Duser.timezone=Asia/Shanghai` |

构建运行：
```bash
cd /www/docker/mtmjhl/web
docker build -t mtmjhl-web:latest .        # 站点 webapp/ 已打补丁后整体打进镜像
docker compose -f ../docker-compose.yml up -d web   # 或使用 compose（Lead 维护）
```

## 2. 文件说明（构建上下文 /www/docker/mtmjhl/web/）

| 文件 | 说明 |
|---|---|
| `Dockerfile` | tomcat:8.5-jre8 + 站点 + 日志目录 |
| `conf/server.xml` | Linux 版 Tomcat 配置，Connector 19777，UTF-8，关闭 autoDeploy |
| `patch_webapp.sh` | 站点配置补丁（jdbc/redis 地址、Jedis 密码、log4j 路径），幂等 |
| `webapp/` | JeeSite 站点（由 server.zip → `Tomcat 8.0/webapps/background` 复制而来，已打补丁） |
| `build_web.sh` | 清理临时探针 + 构建镜像 + 以最终方式运行 + 冒烟 |
| `reset_admin_pw.sh` | 重置后台管理员密码（写 DB + **重启容器清缓存**） |
| `verify_web.sh` | 验收：/a/login 200 + 验证码登录 E2E + 业务页面读 DB |

## 3. 站点配置修改（patch_webapp.sh）

`WEB-INF/classes/jeesite.properties`：
```
jdbc.type=mssql
jdbc.driver=net.sourceforge.jtds.jdbc.Driver
jdbc.url=jdbc:jtds:sqlserver://172.29.0.10:1433/THTreasureDB
jdbc.username=sa
jdbc.password=MtRoot2026Xz9!
redis.host=172.29.0.11
redis.port=6379
redis.filepass=filePass
```
其它：
- `spring-context-jedis.xml`：原文件 JedisPool 未使用密码，补 `timeout=2000` + `password=${redis.filepass}`（幂等，已含 `redis.filepass` 则跳过）。
- `log4j.properties`：RollingFile 输出改到 `/app/log/jeesite/jeesite.log`（对应宿主 `log/web/jeesite/`）。
- `WEB-INF/lib/jtds-1.3.1.jar` 站点自带，无需补。

## 4. 管理员账号

| 项 | 值 |
|---|---|
| 登录名 | **thinkge**（不是 admin） |
| 明文密码 | **MtAdmin2026!** |
| 密码规则 | `hex(salt 8字节) + hex(SHA1^1024(明文, salt))`，共 56 hex（反编译 `SystemService.entryptPassword` + `SystemAuthorizingRealm.initCredentialsMatcher(HashedCredentialsMatcher SHA-1,1024)` 确认） |
| 修改方式 | `bash reset_admin_pw.sh [明文密码] [登录名]` |

★ **两个关键坑**：
1. **改完 DB 必须重启 mtmjhl-web**：JeeSite 用 ehcache 缓存 user 对象，不重启旧密码仍生效（表现：新密码登录 200 失败、旧密码反而成功）。脚本已内置 `docker restart`。
2. **POST /a/login 必须带 `language=1`**：登录页有 language select，浏览器会带；缺省时 `Principal.language=null`，后续权限检查 `UserUtils.getMenuList()` 中 `principal.getLanguage().equals("1")` 抛 NPE → `/a/` 500。curl 模拟登录时必须加 `--data-urlencode "language=1"`。

**验证码**：JeeSite 每次登录必须输验证码（`ValidateCodeServlet`，`/servlet/validateCodeServlet`，4 位，session 里 `validateCode`）。服务端脚本验证方法：临时往容器 webapps/ROOT 放 `_captcha_probe.jsp` 读取 Shiro session 里的 `validateCode` → 用该码 POST 登录 → 删除探针。镜像本身不含该文件（`verify_web.sh` 自动做）。

## 5. 验收证据（2026-11-18 01:23，最终镜像 + 容器）

```
/a/login -> HTTP 200, <title>登录界面</title>，含 loginForm / validateCodeServlet
POST /a/login -> HTTP 302 Location: /a?login        （登录成功）
GET /a/        -> HTTP 200 size=17312，含 mainFrame  （后台首页）
GET /a/sys/user -> HTTP 200，含 thinkge / 系统管理员   （jTDS 读 THTreasureDB.sys_user 成功）
GET /a/sys/role -> HTTP 200，含 角色管理 / 系统管理员
GET /a/sys/menu/treeData -> HTTP 200 size=16918，返回菜单 JSON（读 sys_menu 成功）
Tomcat 日志：main dict load finished，Server startup in 31688 ms
```

业务数据验证：`/a/sys/user`、`/a/sys/menu/treeData` 均来自 `THTreasureDB`（jTDS），说明后台数据源连通正常。

## 6. 运维命令

```bash
docker ps --filter name=mtmjhl-web
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8095/a/login
docker logs --tail 100 mtmjhl-web
tail -100 /www/docker/mtmjhl/log/web/catalina.out
tail -100 /www/docker/mtmjhl/log/web/jeesite/jeesite.log
bash /www/docker/mtmjhl/web/verify_web.sh            # 一键验收
bash /www/docker/mtmjhl/web/reset_admin_pw.sh        # 重置管理员密码并重启
```

## 7. 备注

- JeeSite 的 session/cache 实际使用 **ehcache**（`spring-context-shiro.xml` 里 JedisSessionDAO/JedisCacheManager 均被注释），Redis 仅 JedisPool 懒加载；因此 Redis 宕机不影响后台登录。Redis 是游戏服/登录服依赖（预置房间配置）。
- 站点 `sms-sender`、`manager`、`docs` 未部署（仅 background 站点，复制为 ROOT）。
- Windows 版 Tomcat 的 `bin/*.exe`、原 `server.xml` 未使用；容器内用官方 Tomcat 8.5。
