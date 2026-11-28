# 数据库 / Redis 部署说明（mtmjhl）

> 维护：db-web ｜ 更新时间：2026-11-18 01:25 ｜ 目录：`/www/docker/mtmjhl/db/`

## 1. 交付物一览

| 容器 | 镜像 | 网络 IP | 端口 | 说明 |
|---|---|---|---|---|
| `mtmjhl-db` | `mcr.microsoft.com/mssql/server:2019-latest` | 172.29.0.10 | 1433（仅容器网络，不映射宿主） | SA `MtRoot2026Xz9!`，5 个业务库 |
| `mtmjhl-redis` | `redis:7-alpine` | 172.29.0.11 | 6379（仅容器网络） | 密码 `filePass`，预置 1886 keys |

Docker 网络 `mtmjhl-net`（172.29.0.0/24，已存在，external）。数据卷：
- SQL Server 数据：`/www/docker/mtmjhl/db/mssql` → 容器 `/var/opt/mssql`
- 备份只读：`/www/docker/mtmjhl/db/bak` → 容器 `/bak:ro`（5 个 .bak 共 121MB）
- Redis 数据：`/www/docker/mtmjhl/db/redis` → 容器 `/data`

脚本（全部可重复执行）：
- `docker-run.sh [all|redis|db]` —— 启动两容器（含 Redis 首次 RDB→AOF 初始化）
- `restore.sh [bakdir]` —— 还原 5 库（FILELISTONLY + MOVE，幂等）
- `linked.sh` —— 建 5 个 linked server（SQLNCLI）+ 补建 THGameMatchDBLink + EXEC 验证
- `restart_redis.sh [dump.rdb]` —— 用预置 dump.rdb 初始化 Redis
- `verify_db.sh` —— DB 总验收（表数/账号/linked/Redis/连通性/端口表）
- `sql/1.sql 2.sql 3.sql 4.sql 6.sql` —— 原厂 linked server 脚本副本

## 2. 数据库来源与还原

- 备份来自 SQL Server **2014**（DatabaseVersion 869，备份时间 2022-08-09），已由 SQL Server 2019（15.0.4510.2）自动升级到版本 904。
- 执行：`unzip sources/server.zip` → `db/*.bak` → `bash restore.sh`
- 还原后各库表数（验收基线）：

| 库 | 表数 | 关键数据 |
|---|---|---|
| THAccountsDB | 49 | AccountsInfo 3569 行（非游客 631 行） |
| THTreasureDB | 104 | GameScoreInfo 10576 行（玩家金币）；sys_user 后台账号；sys_menu 235 条 |
| THPlatformDB | 21 | GameRoomInfo 55 行（游戏服端口）；GameKindItem 24 种玩法；DataBaseInfo |
| THRecordDB | 29 | 存取款/游戏记录 |
| THLogDB | 2 | ErrorLog / PoolRecord_* |

- `MOVE` 目标固定在 `/var/opt/mssql/data/`，日志文件 `<db>_log.ldf`，主数据 `<db>.mdf`（多数据文件时 `<db>_2.ndf`）。
- sqlcmd 路径：`/opt/mssql-tools18/bin/sqlcmd`（容器内，需 `-C` 信任证书）。

## 3. linked server —— 结论：provider `SQLNCLI` 直接可用（方案 a）

- 原厂脚本 `1.sql(THAccountsDBLink) / 2.sql(THPlatformDBLink) / 3.sql(THLogDBLink) / 4.sql(THRecordDBLink) / 6.sql(THTreasureDBLink)` **原样执行成功**，无需方案 b/c（无需改 provider，也无需把 4 段式改成 3 段式）。
- 实测 `OPENQUERY` 与 4 段式查询均正常；涉及 4 段式引用的存储过程可 `EXEC`：
  `GSP_GR_LoadSystemMessage`、`GSP_GR_LoadParameter`、`GSP_GP_QueryGrowLevel`、`NET_PW_EfficacyAccounts`、`GSP_GR_WriteGameScore`（23 参数写入路径）、`GSP_GR_LoadSpreadInfo`、`GSP_GR_QueryScoreRanking`、`NET_PW_Signin`。
- 引用 linked server 的对象数：THAccountsDB 19、THTreasureDB 30、THPlatformDB 6、THRecordDB 5、THLogDB 0。
- 已知差异/坑：
  1. `3.sql` 建 `THLogDBLink` 时 `@catalog` 写的是 `THAccountsDB`（原厂脚本如此）→ 该 link 的默认库是 THAccountsDB，需显式 4 段式访问 THLogDB 才正确。
  2. 原厂共有 6 个 linked server，`tools` 包里缺 `5.sql`（`THGameMatchDBLink`）。已补建空库 `THGameMatchDB` + `THGameMatchDBLink`；但**比赛模块的表（MatchPublic/MatchReward/StreamMatchFeeInfo）不在备份中**，比赛相关过程（GSP_GS_LoadGameMatchItem 等）运行时会报「表不存在」。不影响登录/普通房间游戏。
  3. Linux SQL Server 对非 SQL Server provider 报 `Only a SQL Server provider is allowed on this instance`（MSDASQL/ODBC 被拒），SQLNCLI / SQLNCLI11 / MSOLEDBSQL 均可用。

## 4. Redis（含预置数据）

- 预置数据源：`Redis/dump.rdb`（547,432 字节，Redis 5.0.10 生成），含 `RoomCfg:*` / `RoomTotle:*` / `ServerInfo:*` / `AndroidCfg:*` 等。
- 加载后 `dbsize = 1886`（RoomCfg 数百个、RoomTotle/ServerInfo 若干）。
- ★关键坑：compose 里 `--appendonly yes`，Redis **只从 AOF 加载、会忽略 dump.rdb**。首次初始化的正确步骤：
  1. 删掉旧 `appendonlydir`，放入 `dump.rdb`；
  2. 以 `--appendonly no` 启动 → 加载 RDB（dbsize≈1886）；
  3. `CONFIG SET appendonly yes` → 把当前数据集写成 AOF；
  4. `SAVE` → 生成新 dump.rdb；
  5. 以最终参数（`--appendonly yes --save 900 1`）重启，验证 dbsize 仍 1886。
  （脚本：`restart_redis.sh`，可重复执行）
- 验证：`docker exec mtmjhl-redis redis-cli -a filePass ping` → PONG；`dbsize` → 1886。

## 5. 测试账号（客户端/多人联调用）

| 账号 | 明文密码 | MD5（DB LogonPass，小写） | UserID | 昵称 | 金币 |
|---|---|---|---|---|---|
| 13800138000 | abc123456 | 0659c7992e268962384eb17fafe88364 | 42666054 | 测试玩家 | 5,000,000 |
| 13800138001 | abc123456 | 0659c7992e268962384eb17fafe88364 | 42645379 | 测试玩家2 | 5,000,000 |
| 13800138002 | abc123456 | 0659c7992e268962384eb17fafe88364 | 42636558 | 测试玩家3 | 5,000,000 |

- 网狐账号表 `THAccountsDB.dbo.AccountsInfo`：`LogonPass` 存 **32 位小写 MD5(明文)**（库内原有游客号默认 `md5('888888')=21218cca77804d2ba1922c33e0151105`）。
- 金币在 `THTreasureDB.dbo.GameScoreInfo.Score`；登录服通过 `NET_PW_EfficacyAccounts` 读账号信息。
- 新号做法：复制一条现有非游客行（保留 UserID 等字段），改 Accounts/RegAccounts/NickName/LogonPass/Nullity/IsVisitor =0，并确保 GameScoreInfo 有该 UserID 行。

## 6. 为适配容器网络改过的 DB 内配置

| 表 | 字段 | 原值 | 新值 |
|---|---|---|---|
| THPlatformDB.DataBaseInfo | DBAddr / DBPassword | 127.0.0.1 / `159753!@#a` | **172.29.0.10** / **MtRoot2026Xz9!** |
| THPlatformDB.GameGameItem | DataBaseAddr | 127.0.0.1 | **172.29.0.10** |
| THPlatformDB.GameRoomInfo | DataBaseAddr（55 行） | 127.0.0.1 | **172.29.0.10** |

> 服务端配置 ini（ServerParameter.ini/config.ini）由 wine-svc 负责改；DB 表内这套已按容器网络统一。

## 7. 游戏服端口表（THPlatformDB.GameRoomInfo，55 行，ServerKind=1）

ServerID→ServerPort（格式 `ServerID:Port`）：
- 麻将胡了(3400)：470:10066、471:10045、472:10046
- 玛丽水果机(3040)：372:10005、373:10006、374:10007、375:10008
- 大闹天宫(603)：465:10034、466:10035、467:10036、468:10037
- 水浒传(2030)：14:10001、15:10002、16:10003、17:10004
- 九线拉霸(3020)：382:10009、383:10010、384:10011
- 刺激战场(3030)：402:10021、403:10022、404:10023
- 白蛇传(2062)：412:10024、413:10025、414:10026
- 多福多财(2050)：521:10520、522:10521、523:10522
- 冰球突破(3130)：531:10531、532:10532、533:10533
- 英雄联盟(3050)：491:10044、492:10060、493:10061
- 水果777(3060)：481:10041、482:10042、483:10043
- 玉蒲团(3100)：450:10031、451:10032、452:10033
- 地产大亨(3110)：392:10015、393:10016、394:10017
- 财神过年(3120)：397:10018、398:10019、399:10020
- 四驱大赛(3140)：501:10048、502:10064、503:10065
- 王者传奇(3150)：387:10012、388:10013、389:10014
- 心动女主播(3180)：433:10028、434:10029、435:10030
- 连环夺宝(219)：551:10567
- 完整 42 列结构/内容导出：`/www/docker/mtmjhl/log/meta/GameRoomInfo.txt`、`GameRoomInfo_ports.txt`、`GameKindItem.txt`

## 8. 踩坑记录（重要）

1. **`--appendonly yes` 时 dump.rdb 不生效**：见第 4 节，需先 AOF 关闭模式加载再转 AOF。
2. **bind mount 属主**：`db/mssql` 需 `chown -R 10001:0`，`db/redis` 需 `chown -R 999:999`，否则容器内无写权限。
3. **内存**：`MSSQL_MEMORY_LIMIT_MB=1024` 在本镜像被正常接受（实测启动成功）；宿主机 available 约 3.0-3.8G 时 SQL Server 2019 正常。
4. **bash `$( )`/引号**：远程通过 SSH 传复杂脚本时建议本地写 .sh → scp → `bash /tmp/x.sh`，避免嵌套引号被吞。
5. **FILELISTONLY 的 FileType 是 `D`/`L`**（不是 0/1），MOVE 时按 L 判日志文件，脚本已兼容。
6. **sqlcmd 18 需 `-C`**（信任自签证书），否则报 SSL 证书错误。
7. **`THLogDBLink` 的 catalog 是 THAccountsDB**（原厂脚本 bug），使用时注意。
8. **比赛模块缺库**：见第 3 节第 2 点。
9. **MSSQL 端口不要映射到宿主机**（compose 已如此），避免与宿主已有服务冲突。
10. **还原期间**不要同时跑多份 restore（会 DROP/CREATE 冲突）；脚本已做 SINGLE_USER DROP 前置。

## 9. 恢复步骤（灾难恢复/SOP）

```bash
cd /www/docker/mtmjhl/db
# 1) 容器（若 compose 未起）
docker compose -f /www/docker/mtmjhl/docker-compose.yml up -d db redis
# 2) 等待 SQL Server 就绪后还原 5 库（需要 ./db/bak/*.bak 存在）
bash restore.sh
# 3) 建 linked server 并验证
bash linked.sh
# 4) Redis 预置数据初始化/校验
bash restart_redis.sh
# 5) 总验收
bash verify_db.sh
```
后端（任务 2）：`bash /www/docker/mtmjhl/web/reset_admin_pw.sh`（重置管理员并重启 web）、`bash /www/docker/mtmjhl/web/verify_web.sh`（登录 E2E 验）。
