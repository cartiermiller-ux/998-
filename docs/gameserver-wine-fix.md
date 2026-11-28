# GameServer Wine 兼容修复记录（2026-11-18）

> 结论：**GameServer 已在 Wine 下打通**。470/471/472 三个房间已注册到中心服并稳定运行。
> 本文记录三个根因、补丁位置、回滚方法与验证命令。完整攻关过程见 `servers/GAMESERVER-NOTES.md`。

## 现场状态（2026-11-18 06:40）

| 项 | 值 |
|---|---|
| 进程 | `GameServer.exe /ServerID:470/471/472` × 3，ELAPSED 2h36m+，RSS ~37MB |
| 监听 | 容器内 `0.0.0.0:10066`、`0.0.0.0:10045`、`0.0.0.0:10046` |
| 注册 | `server_centre.log`：`游戏服注册成功,序号:470/471/472`（04:05:30–04:05:36） |
| 崩溃 | 04:00 之后无新增 minidump（`servers/hp/Unicode/dump/`） |
| 验收 | `verify.sh` PASS=39 / FAIL=0 |

## 根因 1：Wine 内建 odbc32 缺陷 → 改用原生 Windows ODBC 栈

- 现象：`[FreeTDS] Call failed` / ADO `0x80004005`，`err:odbc:SQLGetStmtAttrW truncating descriptor handle`，且不实现 `SQL_ATTR_CURRENT_CATALOG`。
- 修复：使用 Win11 i386 原生 DLL `odbc32 / odbcint / sqlsrv32 / dbnetlib / schannel`（+ crypt32/bcrypt/ncrypt/secur32/sspicli 随栈可用），复制进 win32 前缀 `system32`，并全部设 `=n` 覆盖。
- 落盘：`servers/win32dll/`（DLL 原件）、`servers/entrypoint.sh` 的 `prepare_gameserver_env()` 自动复制 + 注册表 DSN。

## 根因 2：KernelEngine.dll 连接串里的 DSN 名含逗号

- 原厂连接串：`Provider=SQLOLEDB.1;Password=%s;Persist Security Info=True;User ID=%s;Initial Catalog=%s;Data Source=%s,%ld;`
- 原生 ODBC 把 `Data Source=172.29.0.10,1433` 的逗号当连接串分隔符 → `S1000` 空错误。
- 修复（UTF-16 等长二进制补丁，文件大小 217088 不变）：
  - `Provider=SQLOLEDB.1;`（20 字符）→ `Provider=MSDASQL.1; `（20 字符）
  - `Data Source=%s,%ld;`（19 字符）→ `DSN=MTMJHL;        `（19 字符，尾部空格填充）
- DSN `MTMJHL` 由 entrypoint 在 win32 前缀注册表创建（Driver=C:\windows\system32\sqlsrv32.dll, Server=172.29.0.10,1433, DB=THTreasureDB, UID=sa）。
- 回滚：`cp servers/hp/Unicode/KernelEngine.dll.orig servers/hp/Unicode/KernelEngine.dll`

## 根因 3：SIO_LOOPBACK_FAST_PATH ioctl 未被 Wine 实现 → 空指针崩溃

- 现象：minidump `0xc0000005` @ `GameServer.exe+0x133e7`（`cmp dword ptr [ecx],5`，ecx=NULL）。
- 过程：GameServer 建 socket 时调 `WSAIoctl(s, 0x98000010 /*SIO_LOOPBACK_FAST_PATH*/, ...)`；Wine 返回 `STATUS_NOT_SUPPORTED`（`fixme:winsock:WSAIoctl unimplemented ioctl _WSAIOW(IOC_VENDOR, 16)`）→ 原厂代码走错误分支关闭 socket → Redis `AUTH` 无回复 → 空指针。
- 修复（等长二进制补丁）：VA `0x40b6d5` `75 2F`（jne 错误分支）→ `90 90`（NOP，忽略该 ioctl 失败）；文件大小不变。
- 回滚：`cp servers/hp/Unicode/GameServer.exe.orig servers/hp/Unicode/GameServer.exe`

## 附带清理

- `servers/hp/Unicode/` 下 `schannel.dll / ole32.dll / rpcrt4.dll` 实为 CrashRpt 崩溃转储**目录**，会遮蔽系统 DLL 搜索；已移到 `servers/hp_junk_backup/`，entrypoint 每次启动也会自动清理。

## 验证命令

```bash
docker exec mtmjhl-servers ss -lnt | grep -E ':100(66|45|46)'
docker exec mtmjhl-servers grep -a "游戏服注册成功" /var/log/mtmjhl/server_centre.log
docker exec mtmjhl-servers ps -C GameServer.exe -o pid,etime,rss,cmd
docker exec mtmjhl-redis redis-cli -a filePass --no-auth-warning client list | grep -c hget
docker exec mtmjhl-servers find /opt/hp/Unicode/dump -name '*.dmp' -newermt '-1 hour'
bash /www/docker/mtmjhl/verify.sh
```

## 增删游戏服

编辑 `docker-compose.yml` 的 `servers.environment.GAME_SERVER_IDS`（空格分隔 ServerID，端口表见 `THPlatformDB.GameRoomInfo.ServerPort`），
然后 `docker compose up -d --force-recreate servers`。

## 2026-11-18 07:5x 多玩法开放（16 个游戏服）

- `docker-compose.yml` 的 `GAME_SERVER_IDS` 已扩到 **16 个房间**：
  `470 471 472`（麻将胡了）+ `14`(水浒传) `521`(多福多财) `412`(白蛇传) `382`(九线拉霸)
  `372`(玛丽水果机) `481`(水果777) `450`(玉蒲团) `392`(地产大亨) `397`(财神过年)
  `531`(冰球突破) `501`(四驱大赛) `433`(心动女主播) `465`(大闹天宫)
- 每个 GameServer 约 36-39MB RSS，16 个合计约 0.6GB；容器内 16 个端口全部监听、中心服全部注册成功、无崩溃转储、verify PASS=40/FAIL=0。
- **PC 客户端实测可进入游戏的 13 款**：麻将胡了、水浒传、白蛇传、九线拉霸、玛丽水果机、水果777、玉蒲团、地产大亨、财神过年、冰球突破、四驱大赛、心动女主播、大闹天宫（截图 `static/client/screenshots/games/`）。
- 客户端（PC）修复三处：
  1. `src/app/ui/main/gameListLayer.lua`：去掉 PC 端「不能进入游戏」硬编码（`IS_ONLIEN and PLATFORM_OS_WINDOWS` 分支）；
  2. `res/slots/`（314 个文件，来自 APK assets）补齐——PC 包原缺该目录，slots 类游戏进入即崩（libcocos2d.dll +0x236fc0）；
  3. `app/ui/game/slotsui.lua`、`app/gamebase/slotsui.lua` 退出确认框改直退（PC 上该框按钮点不动）。
- **仍不可玩**：
  - **多福多财（2050）**：客户端包 `game_dfdc.zip` 内 Lua 为新版加密格式（文件头 `ZRFK NML2…`），旧版 PC 引擎（文件头 `0c0fc01c…`）无法加载 → `module 'game.dfdc.src.dfdcmodule' not found`；需原厂兼容包或新版引擎；
  - **水果老虎机**：服务端 `GameKindItem`/`GameRoomInfo` 无对应配置，无法开服（大厅「敬请期待」）。
