# 998麻将胡了 · 蒙特麻将胡了（网狐6603）— 容器化部署工程

> 本仓库是「蒙特麻将胡了」（品牌名 **998**，网狐 **6603** 棋牌平台）在生产服务器上的完整容器化部署工程与交付资料备份。
>
> - 仓库整理时间：2026-11-28
> - 来源服务器：`38.14.197.87`（CentOS 7.6 / Docker 26.1.4 / Docker Compose v2.27.1）
> - 部署形态：Docker Compose 多容器编排（`mtmjhl-net`，172.29.0.0/24），与服务器上其他业务隔离

---

## 1. 项目概览

| 层 | 技术栈 |
|---|---|
| 登录/大厅/中心/协调服务 | 网狐6603 原厂程序（Go 编译的 Windows PE：`server_login.exe`、`server_hall.exe`、`server_centre.exe` 等），在 **Wine** 容器中运行 |
| 游戏服 | 原厂 C++ MFC `GameServer.exe /ServerID:N`（32 位），同一 Wine 容器内多开；已做 Wine 兼容二进制补丁 |
| 管理后台 | JeeSite（Tomcat 8 + JDK 8），容器 `mtmjhl-web` |
| 数据库 | SQL Server 2019（Docker），5 个业务库 + linked server 配置 |
| 缓存 | Redis 7（房间/机器人/彩金配置缓存，预置 `dump.rdb`） |
| 静态/热更 | nginx（客户端下载站 + 热更资源） |
| 客户端 | Cocos2d-Lua（cocos2d-x 3.x + lua 5.1）：PC / Android / iOS 三端产物 |

---

## 2. 容器架构与端口

| 容器 | 镜像 | 宿主端口 | 职责 |
|---|---|---|---|
| `mtmjhl-db` | `mcr.microsoft.com/mssql/server:2019-latest` | 不映射（仅容器网络 172.29.0.10:1433） | SQL Server 2019：`THAccountsDB / THTreasureDB / THPlatformDB / THRecordDB / THLogDB` + 5 个 linked server |
| `mtmjhl-redis` | `redis:7-alpine` | 不映射（172.29.0.11:6379） | 密码 `filePass`，预置 1886 个 key（RoomCfg / RoomTotle / ServerInfo 等） |
| `mtmjhl-web` | `mtmjhl-web:latest`（Tomcat 8.5 + JRE 8 + JeeSite） | **8095 → 19777** | 管理后台 |
| `mtmjhl-servers` | `mtmjhl-servers:latest`（Ubuntu 22.04 + Wine 11） | **18400**（登录服）、**18420**（大厅）、8410/8411/8550（内部协调）、10000-10100 / 10500-10600（游戏服端口段） | Go 登录/大厅/中心/协调 服务 + **16 个游戏服房间**（`GAME_SERVER_IDS` 见 `docker-compose.yml`） |
| `mtmjhl-static` | `nginx:alpine` | **8096 → 80** | 客户端下载站 / 热更资源 |

网络：`mtmjhl-net`（bridge，172.29.0.0/24，需预先创建）。

---

## 3. 访问地址与账号（部署时实测值）

| 项目 | 地址 / 值 |
|---|---|
| 管理后台 | <http://38.14.197.87:8095/> ；账号 `thinkge` / `MtAdmin2026!` |
| 静态资源 / 客户端下载 | <http://38.14.197.87:8096/> ；HTTPS 域名 <https://cdn.998.us.com/> |
| 登录服（客户端入口） | `38.14.197.87:18400`（TCP） |
| 大厅服 | `38.14.197.87:18420`（TCP，由登录服下发） |
| 游戏服端口 | 由大厅下发：10066/10045/10046（麻将胡了）、10001（水浒传）、10520（多福多财）、10024（白蛇传）、10009（九线拉霸）、10005（玛丽水果机）、10041（水果777）、10031（玉蒲团）、10015（地产大亨）、10018（财神过年）、10531（冰球突破）、10048（四驱大赛）、10028（心动女主播）、10034（大闹天宫）等 |
| SQL Server | `172.29.0.10:1433`（仅容器网络）；SA 密码 `MtRoot2026Xz9!` |
| Redis | `172.29.0.11:6379`（仅容器网络）；密码 `filePass` |
| 测试玩家账号 | `13800138000 / abc123456`、`13800138001 / abc123456`、`13800138002 / abc123456`（金币各 500 万） |
| 后台管理员 | `thinkge` / `MtAdmin2026!` |

> 说明：登录不需要短信验证码（账号 + 密码，客户端上传 MD5）；**注册**需要短信验证码（原厂短信通道不可用），新账号需在 `THAccountsDB.AccountsInfo` 中创建（SOP 见 `docs/`）。

---

## 4. 目录结构

```
.
├── docker-compose.yml                     # 容器编排（唯一入口）
├── docker-compose.yml.bak_*               # 历史备份
├── verify.sh                              # 一键验收脚本
├── docs/                                  # 部署/数据库/后台/客户端/游戏服 Wine 修复等文档
├── db/
│   ├── bak/                               # ★ SQL Server 5 个业务库备份（.bak，用于恢复）
│   ├── sql/                               # 原厂 linked server 脚本 1~6.sql
│   ├── init/                              # 初始化脚本（幂等）
│   ├── diag/                              # 排障脚本
│   ├── tools/                             # 数据库工具脚本
│   ├── redis/                             # Redis 预置数据（dump.rdb / AOF）
│   ├── docker-run.sh  restore.sh  linked.sh  verify_db.sh  restart_redis.sh
├── web/                                   # 后台镜像构建（Dockerfile + JeeSite webapp + 配置补丁）
├── servers/                               # Wine 游戏服镜像构建
│   ├── Dockerfile  entrypoint.sh          # 镜像与启动入口
│   ├── hp/                                # ★ 原厂服务端程序（login/hall/centre/GameServer + 资源）
│   ├── win32dll/  oledb/                  # Wine 兼容所需原生 Windows DLL / ODBC 栈
│   ├── patch_kernelengine.sh  init-prefix.sh  setup_prefix32.sh  ...（Wine 前缀与补丁脚本）
│   ├── GAMESERVER-NOTES.md  README-wine.md
├── static/                                # 静态站 / 下载站 / 热更资源 / 客户端产物
│   ├── client/                            # PC zip、APK、IPA（中文名 + ASCII 别名）
│   ├── download/update/                   # 客户端热更资源与各玩法资源
│   └── df/config/                         # 原厂 launcher 配置留档
└── README.md
```

---

## 5. 从本仓库重新部署（概要）

> 目标机器需安装 Docker 与 Docker Compose v2；仓库整体放到 `/www/docker/mtmjhl`（compose 使用相对路径）。

```bash
# 1) 创建网络
docker network create --subnet 172.29.0.0/24 mtmjhl-net

# 2) 恢复 SQL Server 数据
#    - 启动 db/redis：docker compose up -d db redis
#    - 进入 mtmjhl-db 用 sqlcmd 依次 RESTORE db/bak/*.bak（脚本参考 db/restore.sh）
#    - 执行 db/sql/1~6.sql 建立 linked server（db/linked.sh）

# 3) 初始化 Redis（用 db/redis/dump.rdb 预置数据）
#    关键坑：compose 开启 appendonly 时 Redis 只读 AOF；需先以 --appendonly no 启动加载 RDB，再 CONFIG SET appendonly yes
#    参考 db/restart_redis.sh、docs/db-notes.md

# 4) 构建/启动业务容器
docker compose up -d web servers static

# 5) 验收
bash verify.sh
```

Wine 前缀（`servers/wineprefix*`）为运行时生成目录，仓库不含；首次部署请参考 `servers/init-prefix.sh`、`servers/setup_prefix32.sh`、`servers/entrypoint.sh` 与 `docs/gameserver-wine-fix.md` 初始化。

---

## 6. 本仓库包含 / 不包含

**包含**：容器编排与构建文件、入口/补丁脚本、后台 webapp、SQL Server 业务库备份、Redis 预置数据、客户端三端产物、热更资源、部署文档与历史排障脚本。

**不包含**（受 GitHub 单文件 100MB 限制与仓库体积限制）：

| 路径 | 说明 |
|---|---|
| `sources/` | 原厂原始交付包（`server.zip` 287MB、完整源码压缩包 2.95GB 等）。需要原始包请从原交付渠道获取 |
| `db/mssql/` | 运行时数据库数据文件（请用 `db/bak/*.bak` 恢复） |
| `servers/wineprefix*` | Wine 运行时前缀（按脚本重建） |
| `log/` | 运行日志 |

> 注意：`servers/hp/` 与 `static/` 体积较大（合计约 1.4GB），但它们是游戏服程序与客户端/热更资源，属于完整交付的一部分，已包含在仓库中。

---

## 7. 文档索引

| 文档 | 内容 |
|---|---|
| `docs/蒙特麻将胡了_容器化部署说明.md` | **最完整**：访问地址、账号、容器架构、客户端改造、数据库、验收记录 |
| `docs/SERVER_FACTS.md` | 服务器事实与工作约定（端口、目录、账号约定） |
| `docs/db-notes.md` | SQL Server / Redis 部署与还原说明（含 linked server 坑） |
| `docs/web-notes.md` | JeeSite 后台镜像与补丁说明 |
| `docs/client-notes.md` | 客户端改造与热更静态服务说明 |
| `docs/gameserver-wine-fix.md` | GameServer 在 Wine 下的 3 个根因与二进制补丁记录（可回滚） |
| `servers/GAMESERVER-NOTES.md` | Wine 游戏服完整攻关过程 |
| `servers/README-wine.md` | Wine 容器侧技术说明 |

---

## 8. 已知限制与注意事项

1. **注册需要短信验证码**：原厂短信通道不可用，新账号需写入 `THAccountsDB.AccountsInfo`（客户端登录不需要验证码）。
2. **比赛模块缺表**：原厂备份不含比赛模块表，相关存储过程会报「表不存在」，不影响登录与普通房间玩法。
3. **Wine 补丁**：`KernelEngine.dll`、`GameServer.exe` 为等长二进制补丁（文件大小不变），回滚方法见 `docs/gameserver-wine-fix.md`。
4. **客户端内置服务器地址**：PC/APK/IPA 均已改为 `38.14.197.87`；更换 IP/端口需重新打包客户端（详见 `docs/client-notes.md`）。
5. **内存**：全套容器运行时约占 2.3GB 内存（MSSQL ~1GB + web ~0.4GB + servers ~0.9GB）；与交易所等业务同机部署时注意内存余量。
6. **容器重启策略**：当前生产容器实际重启策略为 `no`（非 compose 中声明的 `unless-stopped`），服务器重启后需手动 `docker compose up -d`。

---

## 9. 安全提醒（重要）

本仓库包含服务器信息、数据库 SA 密码、Redis 密码、后台管理员账号以及完整游戏服务端/客户端程序。**请勿将本仓库设为公开**，并建议定期轮换上述口令。

---

## 10. 当前运行状态（仓库整理时）

- 截至 2026-11-27 19:08，`mtmjhl-*` 5 个容器均已停止（`Exited`），数据完整保留在服务器 `/www/docker/mtmjhl`；
- 启动方式：`cd /www/docker/mtmjhl && docker compose up -d`。
