# 蒙特麻将胡了 容器化部署 — 服务器事实与工作约定（Lead 维护）

> 最后更新：2026-11-18 00:55（Asia/Shanghai）

## 1. 服务器访问

| 项目 | 值 |
|---|---|
| 公网 IP | `38.14.197.87` |
| SSH | `root` / `xiclBNJX3740`，端口 22（**已开通，root 权限可用**） |
| 宝塔面板 | <https://38.14.197.87:29962/6cc56b2c>，账号 `etnjm3wl` / `5d1fff87`（该 URL 目前探测为 nginx 404，改面板配置非必须，SSH 即可完成全部工作） |
| 系统 | CentOS 7.6 / kernel 3.10 / Docker 26.1.4 / compose v2.27.1 |
| 磁盘 | `/` 20G（剩 ~18G）；**`/www` 984G（剩 921G，所有部署数据放这里）** |
| 内存 | 7.8G 总量，当前可用约 4.5G（已有 jy-* / krc-* 业务在跑，**务必节约内存**） |
| 防火墙 | firewalld 处于 active，但 INPUT 规则实际全放行，新端口无需额外开 |

**SSH 调用方式（本机 PowerShell）**

```powershell
$env:SSH_PASS='xiclBNJX3740'
$py='C:\Users\Admin\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\python\python.exe'
# 直接执行命令（较长脚本建议先写成本地 .sh 再 --file）
& $py 'C:\Users\Admin\Desktop\新任务\ssh_run.py' 'docker ps --format "table {{.Names}}\t{{.Status}}"'
& $py 'C:\Users\Admin\Desktop\新任务\ssh_run.py' --file 'C:\Users\Admin\Desktop\新任务\某个脚本.sh'
```

上传文件参考 `C:\Users\Admin\Desktop\新任务\mtmjhl_upload.py`（paramiko SFTP，含进度/校验），复制改造即可。

## 2. 目标栈（网狐6603）

| 组件 | 形态 | 容器化方式 |
|---|---|---|
| SQL Server 5 库 | `db/TH{Accounts,Treasure,Platform,Record,Log}DB.bak` | `mcr.microsoft.com/mssql/server:2019-latest` Linux 容器，RESTORE 还原，再执行 linked server 脚本（见 `tools/脚本/1~6.sql`） |
| Redis | 密码 `filePass`，库 0 | `redis` Linux 容器 |
| 后台（JeeSite，Tomcat8/JDK8） | `Tomcat 8.0/webapps/background`，HTTP 端口 **19777** | Tomcat8 + JDK8 Linux 容器（jTDS→SQL Server） |
| 登录/大厅/中心服务 | `hp/login/server_login.exe`、`server_hall.exe`、`server_centre.exe`（**Go 编译的 Windows PE**） | **Wine 容器** |
| 游戏服务 | `hp/Unicode/GameServer.exe /ServerID:N`（C++ MFC，32 位） | **同一 Wine 容器** |
| 客户端热更资源 | `热更.zip`、`热更新/download.zip` | nginx 静态容器 |
| 客户端 | APK / IPA / PC（`大发pc.zip`） | 分析并改服务器地址后重新打包 |

**服务端监听端口（来自配置文件）**：Correspond 8410（另有 8411/8550）、LogonServer 8400、Hall 8421 与 18420、DbR 8810、LogSvr 18400（原厂外网日志服务，可能需本地化/禁用）、Tomcat 19777、Redis 6379、SQL 1433；游戏服端口待 DB 还原后从 `GameServerInfo` 等表确认（登录配置中 `GoRouteNum = 6000`）。
**对外服务地址**：`ServerParameter.ini` 的 `[ServerInfo] ServiceAddr=47.101.130.34` 等原厂 IP 一律改成 `38.14.197.87`；容器内部互访用 `172.29.0.x` 或 127.0.0.1。

## 3. 服务器目录与 Docker 约定

```
/www/docker/mtmjhl/
├── sources/      # 上传的原始压缩包（server.zip=服务端, tools.zip, decrypt.zip, client_pc.zip, hotupdate.zip, client_apk_trim.apk, hot.zip）
├── db/           # SQL Server 初始化脚本/备份文件
├── web/          # 后台容器（Dockerfile、webapps、配置）
├── servers/      # Wine 容器（Dockerfile、hp 目录、Wine 前缀、启动脚本）
├── static/       # 热更静态资源（nginx 容器）
├── log/          # 各容器日志卷
├── docs/         # 部署文档
└── docker-compose.yml   # **仅 Lead 修改**，其他人只读
```

- Docker 网络：`mtmjhl-net`（已创建，bridge，172.29.0.0/24，网关 .1）
- 计划固定 IP / 容器名 / 宿主端口（**不要改动，冲突找 Lead**）：

| 容器 | 网络 IP | 宿主机端口 |
|---|---|---|
| mtmjhl-db | 172.29.0.10 | 不映射（仅容器网络） |
| mtmjhl-redis | 172.29.0.11 | 不映射 |
| mtmjhl-web | 172.29.0.12 | 8095 -> 19777 |
| mtmjhl-servers | 172.29.0.13 | 8400/8410/8411/8550/8421/18420/8810 + 游戏端口（6000+ 段按需） |
| mtmjhl-static | 172.29.0.14 | 8096 -> 80 |

- SQL Server SA 密码定为：`MtRoot2026Xz9!`（可在 compose/脚本中统一使用）；如被 SQL 复杂度拒绝再调整。
- 严禁：`docker system prune`、删除/重启 `jy-*` / `krc-*` 容器、修改 `/www/docker/jy`、`/www/server` 下原有站点、占用 8090-8094/8099/6005/9008 端口。
- 开发阶段允许 `docker run` 临时容器（命名 `mtmjhl-dev-*`），完成后清理；最终以 Lead 的 compose 为准。

## 4. 本地素材位置（Windows）

- 原始 RAR：`C:\baidunetdiskdownload\蒙特麻将胡了.rar`（密码 `www.9niuym.com`）
- 已解压全包：`C:\Users\Admin\Desktop\新任务\mtmjhl_extract\蒙特麻将胡了\`
- 服务端全量解压：`C:\Users\Admin\Desktop\新任务\mtmjhl_work\server\mtmjhl\`（hp / Tomcat 8.0 / Redis / db）
- 工具：`C:\Users\Admin\Desktop\新任务\mtmjhl_work\tools\`（含 `脚本\1~6.sql`、`蒙特解密\toolbox2.exe`）
- 归档清单：`C:\Users\Admin\Desktop\新任务\mtmjhl_lists\*.txt`
- 二进制/配置扫描结果：`C:\Users\Admin\Desktop\新任务\mtmjhl_analysis\`
- 上传脚本模板：`C:\Users\Admin\Desktop\新任务\mtmjhl_upload.py`

## 5. 关键分析结论（截至当前）

1. `hp/login/server_login.exe`、`server_hall.exe`、`server_centre.exe`、`recentlyCorrespond.exe` 是 **Go 语言编译的 Windows x64 PE**（内部 go-mssqldb / go-redis），Wine 下运行概率较高；配置文件为同目录 `config.ini`、`ServerParameter.ini`、`redisRead/Write.ini`。
2. `hp/Unicode/GameServer.exe` 是 **32 位 MFC140 C++ 程序**（依赖同目录 `KernelEngine.dll`、`GameService.dll`、`ServiceCore.dll`、`ModuleManager.dll` 及 `mfc140u.dll`/`MSVCP140.dll`/`VCRUNTIME140.dll`），Wine 需 win64 前缀 + wow64 + VC++2015-2022 运行库。
3. `Tomcat 8.0` 是 Windows 版 Tomcat，但 Java 站点本身跨平台；`background` 为 JeeSite（Spring4/MyBatis/Shiro/Druid）站点，`WEB-INF/classes/jeesite.properties` 内含 jTDS 连接串（127.0.0.1:1433/THTreasureDB，sa/`159753!@#a`）；`sms-sender` 为短信发送小应用。
4. 数据库 5 个 `.bak` 共约 128MB，需 SQL Server 还原（版本待 `RESTORE HEADERONLY` 确认）；`tools/脚本/1~6.sql` 创建 4 个 linked server（`SQLNCLI` 提供商，Linux SQL Server 可能不支持 → 备用方案见任务卡）。
5. 玩家/后台文案、客户端资源均为原厂演示数据；后台默认账号密码需在 DB 中重置（JeeSite `sys_user` 表，密码 SHA1+盐规则待查）。
6. 客户端（APK/IPA/PC）内服务器地址与热更地址需改为 `38.14.197.87`；`蒙特解密\toolbox2.exe` 是资源解密工具。

## 6. 协作规则

- 只写自己任务卡 `write_scopes` 内的目录/文件；共享文件（docker-compose.yml、本文件、部署文档）由 Lead 维护。
- 每完成一个可验证节点，就在任务卡上 `complete` 并给 Lead 发消息（含：做了什么、验证命令与输出、遗留问题）。
- 遇到阻塞先自证 3 条排查路径，再上报 Lead；不要长时间空转。
- Windows 命令一律用 `pwsh` 工具；删改前确认绝对路径。

---

## 7. 进展快照（Lead 维护，2026-11-18 01:00）

- 上传：`sources/server.zip`（286.5MB）多流分块上传中，预计 01:10 前完成；随后 tools/decrypt/hotupdate/client 包。**热更.zip(1.4GB) 已确认不需要上传**（download.zip 内已含 18 个 game_*.zip）。
- Docker：`mtmjhl-static` 已启动（8096->80，挂载 /www/docker/mtmjhl/static）；`mtmjhl-db`、`mtmjhl-redis` 已由 db-web 启动。
- 编排文件：`/www/docker/mtmjhl/docker-compose.yml` 已由 Lead 落地（static/db/redis/web/servers 五服务，网络 external mtmjhl-net）。
- BT 面板：本地/公网 https://127.0.0.1:29962/6cc56b2c 均返回 404（`Server: nginx`, 空 body），面板版本 13.2.0，进程在跑但路由 404 —— **属既有状态，本次部署用 SSH，不依赖面板**；后续如需修复面板再单独处理。
- SSH：已开启 pubkey（`C:\Users\Admin\.ssh\mtmjhl_key`）并把 MaxStartups 提升到 40:30:120，便于团队/多流传输。

## 8. 客户端机制（client 摸底结论，重要）

- PC 与安卓客户端同源 Cocos2d-Lua；PC `src/**/*.lua` 明文；APK `assets/src/**/*.luac` 为「明文 lua + 52 字节头」加密格式。
- 加密工具：`蒙特解密\toolbox2.exe`（91源码_v1.1 GUI：指定目录 + 加密/解密），client 已用 Win32 消息自动化封装成 `mtmjhl_work/client_tools/toolbox_cli2.ps1`，往返加解密字节一致、可安全改 APK。
- 服务器地址不硬编码：启动先 HTTP 拉远端 JSON（原地址为阿里云 OSS，已失效）；字段 `Ip`/`Port`/`PCIp`/`DownloadPath`/`DownloadPathPc`/`MsgPath` 等；登录用 `Ip:Port`（PC 用 `PCIp:Port`），大厅/游戏服由登录服下发。
- 静态服务目录规划（/www/docker/mtmjhl/static → http://38.14.197.87:8096）：
  - `/df/config/index_pc.html`、`/df/config/index.html`（自建 config JSON，明文）
  - `/download/update/update_version.txt`、`update_reslist.txt`、`game_<name>.html`、`game_<name>.zip`（18 个）
  - `/download/updatePc/update_version.txt`、`update_reslist.txt`、`src/**.luac`
  - `/client/`（改造后 PC zip 与 APK 产物）
- 登录端口暂定 8400，待 wine-svc 实测确认；config JSON 可随时改，无需重打包客户端。

## 9. DB 相关线索

- THAccountsDB 含 GameItemInfo；THPlatformDB 含 GameRoomInfo、ServerPort 字段；5 库均含 KindID/ServerID/UserID/GameScoreInfo —— 游戏服端口/玩法映射应从 DB 表读取（db-web 还原后导出）。
- Redis 初始数据来自 `mtmjhl/Redis/dump.rdb`（547KB，含 RoomCfg/ServerInfo/RoomTotle 等），必须随 redis 容器加载。

## 10. Wine 实测结果（2026-11-18 01:15）

- 镜像 `mtmjhl-servers:latest`（2.25GB，Ubuntu22.04 + WineHQ stable 11.0 + Xvfb + VC++2022），wineprefix 1.4GB 在 `servers/wineprefix`（含 syswow64 mfc140u/msvcp140/vcruntime140）。
- **关键坑**：无头环境 `wineboot -u` 会卡死（等 mono/gecko 对话框）→ 必须 `WINEDLLOVERRIDES="mscoree,mshtml="`。
- 三个 Go 服务在 Wine 下实测正常（DB/Redis/内部注册全通）：
  - server_centre.exe：RPC 监听 **8411**；`大厅服注册成功 Id=-1 Ip=38.14.197.87 Port=18420`；彩金 66 条从 DB/Redis 读出
  - server_hall.exe -1：监听 **18420**；`正在连接协调→连接协调成功`
  - server_login.exe：监听 **18400**（日志「开始监听客户端连接 :18400」，config.ini `LogSvrPort=18400`、原厂 `LogSvrIp=47.101.130.34` → **18400 就是客户端登录口**）
  - 另有 8410（correspond 入）/8550（correspond out）监听
  - 8400/8421/8810 无进程监听（配置残留/备用）
  - 内存：centre 101MB + hall 31MB + login 20MB + wine 基建 ~75MB ≈ 230MB
- **客户端登录端口最终结论：18400**（不是 8400）；对外公告 IP=38.14.197.87（config.ini LogSvrIp、ServerParameter.ini ServiceAddr、hall HallSvrIp）。
- `Skiffen.rar` 内为 2021 老版本 exe，备用未使用。

## 11. 最小可用栈上线（2026-11-18 01:28）

- 容器 `mtmjhl-servers-live`（独立于最终 compose，IP 172.29.0.13）运行 3 个 Go 服务，使用 **独立 prefix 副本 servers/wineprefix-live**，避免与 wine-svc 的 GameServer/ADO 调试互相干扰。
- 宿主公网监听：**18400（登录）/18420（大厅）** + 8410/8411/8550（内部/按需）+ 10000-10100/10500-10600（预留给 GameServer）。
- 本机（Windows）公网 TCP 实测：18400 OK、18420 OK、8095 OK、8096 OK。
- 服务日志：login「开始监听客户端连接 :18400」；hall「大厅服务器启动,ID=-1,38.14.197.87:18420」；centre「大厅服注册成功 Ip=38.14.197.87 Port=18420」。
- GameServer（C++ 32 位）卡点：KernelEngine.dll 内硬编码 ADO 连接串 `Provider=SQLOLEDB.1;...;Data Source=%s,%ld`（运行时 COM 晚绑定，PE 导入表看不到），Wine 缺 SQLOLEDB provider；正在装 MDAC/原生 oledb32 或 ProgID→MSDASQL/FreeTDS 重定向方案，wine-svc 攻坚中。
