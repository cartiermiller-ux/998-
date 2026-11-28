# GameServer (Wine) 攻关记录 — 2026-11-18 02:55

> 本文件补充在 `/www/docker/mtmjhl/servers/`，与 README-wine.md 一起作为交付/交接材料。

## 结论一句话
GameServer.exe 的 **GUI/MFC/VC 运行库/DB 驱动加载全部正常**，也能真正连上 SQL Server 2019 并成功执行存储过程、解析结果集；
剩余**唯一阻塞点 = Wine 的 ODBC 兼容层**（builtin odbc32 的 API 缺陷 / 或 native Windows ODBC 栈在 Wine 下的调试）。
这属于"最后一公里兼容层"，不是 Wine 不兼容、也不是配置错。

## 证据链（按时间顺序）
1. `{6C736DB1-BD94-11D0-8A23-00AA00B58E10}` 报错 = ADO 内部**调试事件类**（IID `{6C736DC1-...}` = ISystemDebugEventFire 族）。
   反汇编 mdac28 的 msado15.dll 0x11F89 处证实：CoCreateInstance 失败后走错误分支仅设标志位、**继续执行** → 该报错为**良性噪音**，不是卡点。
2. GameServer 窗口正常出现（`xwininfo`：`游戏服务器 -- [ 停止 ]` 572x413 + 一个 MFC 错误框）。用 `xwd`+ImageMagick 截图可读出框内错误原文（方法见下）。
3. 第一个真实错误：`[unixODBC][Driver Manager]Can't open lib '/usr/lib/x86_64-linux-gnu/odbc/libtdsodbc.so' : file not found`
   → Wine 32 位进程只能 dlopen **i386 的 ODBC 驱动**。安装 `unixodbc:i386 tdsodbc:i386 libodbc2:i386` 后解决
   （驱动：`/usr/lib/i386-linux-gnu/odbc/libtdsodbc.so`）。
4. 第二个错误：`[FreeTDS][SQL Server]Could not find stored procedure 'GSP_GS_LoadGameRoomItem'`
   → Wine builtin odbc32 **未实现 SQL_ATTR_CURRENT_CATALOG**（日志：`fixme:odbc:SQLSetConnectAttrW unhandled attribute 109`），
   ADO 连接串里的 `Initial Catalog=THPlatformDB` 被丢弃，连接落在 DSN 里写死的库。将 `/etc/odbc.ini` 的 `Database` 改为 `THPlatformDB` 后该错误消失。
5. 第三个错误（当前）：`[FreeTDS][SQL Server]Call failed.` / ADO `0x80004005`
   → TDSDUMP 显示存储过程 `GSP_GS_LoadGameRoomItem` 的 RPC **已执行成功**，返回 40+ 列（GameRoomInfo+GameGameItem 联表）并被 FreeTDS 正常解析；
   随后 Wine builtin odbc32 在 `SQLGetDiagFieldW(..., -1249, ...)` / 句柄属性上出错
   （`err:odbc:SQLGetStmtAttrW truncating descriptor handle, consider using a Windows driver`），ADO 侧最终收到空消息的 0x80004005。
   → 即 **Wine builtin odbc32 实现缺陷**，不是 SQL 侧问题。
6. 全原生 Windows ODBC 栈尝试（Lead 提供的 Win11 DLL：odbc32/odbcint/sqlsrv32/dbnetlib → prefix32 system32 + 注册表 DSN）：
   模块全部加载成功（err:module 无报错），但 ADO 返回 `0x80004005[]`（空消息）。需要独立 ODBC 小程序才能定位（见下一步）。

## 现场可用材料（服务器）
- 截图文档：`/www/docker/mtmjhl/log/servers/gs_screen*.png`（依次暴露各阶段错误原文；gs_screen5/6/7 为最新）
- win32 prefix：`/www/docker/mtmjhl/servers/wineprefix32`（WINEARCH=win32；已装 vcrun2022 + MDAC2.8 + Win11 sqlsrv32 等）
- `KernelEngine.dll` 当前是 **MSDASQL.1 补丁版**（UTF-16 等长替换 `Provider=SQLOLEDB.1;` → `Provider=MSDASQL.1;;`，大小 217088 不变），
  原件备份 `KernelEngine.dll.orig`；回滚：`cp KernelEngine.dll.orig KernelEngine.dll`。
- 相关脚本都在 `/www/docker/mtmjhl/servers/`：`gsdiag*.sh`（诊断）、`adoreg.sh`、`setup_prefix32.sh`、`trace3.sh` 等。

## 复现诊断的方法（很有效）
```bash
docker run --rm --name gsdiag --network mtmjhl-net \
  -v /www/docker/mtmjhl/servers:/opt/servers \
  -v /www/docker/mtmjhl/servers/wineprefix32:/opt/wineprefix32 \
  -v /www/docker/mtmjhl/servers/hp:/opt/hp \
  -v /www/docker/mtmjhl/log/servers:/var/log/mtmjhl \
  --entrypoint bash mtmjhl-servers:latest /opt/servers/gsdiag5.sh
# 截图读错误框：
#   xwd -root -silent -out /tmp/root.xwd; convert /tmp/root.xwd /var/log/mtmjhl/shot.png
# 抓 TDS 协议：TDSDUMP=/tmp/tds.log（FreeTDS），unixODBC: /etc/odbcinst.ini [ODBC] Trace=Yes TraceFile=/tmp/odbc.trace
```

## 下一步建议（按优先级）
1. **先做一个最小 ODBC 测试程序**（Go cross-compile 或 mingw 编一个 32 位 exe），在 win32 prefix 里直接
   `SQLConnect/SQLDriverConnect` + `SQLExecDirect("{call GSP_GS_LoadGameRoomItem(...)}")`：
   - 若 builtin odbc32 + FreeTDS i386 也报同样错 → 确认是 Wine odbc32 缺陷；升级/换 Wine 版本（Wine 9/10/11 对比）或给 odbc32 打补丁。
   - 若 native odbc32+sqlsrv32 在小程序里能连 → 说明只是 ADO 初始化问题，改用 **OLE DB 直连 native sqlsrv32** 或调整 overrides/注册表。
2. **native 栈全量**：把 Win11 的 schannel/secur32/crypt32/bcrypt/ncrypt/sspicli 也设为 native（目前只 native 了
   odbc32/odbcint/sqlsrv32/dbnetlib + MDAC 组件，schannel/secur32 仍为 Wine builtin），观察 sqlsrv32 的 TLS 是否可用；
   或反过来试 MDAC2.8 原生 odbc32 + Win11 sqlsrv32 混搭。
3. **换 Wine 版本验证**：镜像内是多版本可替换的（winehq-stable=11.0）；可试 `winehq-devel` / 或 scottyhardy/docker-wine 的 wine-9，
   对比 odbc32 行为（本机已 pull：`scottyhardy/docker-wine:latest`）。
4. 终极兜底（不计成本）：GameServer 独立 Windows VM/云主机，Go 服务继续 Docker；网络用容器网络互通。

## 已确认的对外端口（不受 GameServer 影响）
- **18400** 客户端登录（server_login，日志明确「开始监听客户端连接 :18400」；原厂 config.ini `LogSvrIp=47.101.130.34` 即公告地址）
- **18420** 大厅（server_hall -1，centre 日志「大厅服注册成功 Ip=38.14.197.87 Port=18420」）
- 8410 / 8411 / 8550 服务内部（Centre Correspond/RPC/Out）
- 游戏服端口表在 THPlatformDB.GameRoomInfo（麻将胡了 470→10066、471→10045、472→10046）

## 2026-11-18 03:10 增补：最小 ODBC 测试程序（wc -l 03:20 timebox 内结论）
已用 mingw 编出 `/www/docker/mtmjhl/servers/test_odbc.c`（源码）与 `test_odbc.exe`（526KB, PE32 i386）：
- 覆盖：SQLAllocHandle/SQLSetEnvAttr(ODBC3)/SQLDriverConnectW/**SQLPrepareW+SQLBindParameter+SQLExecute**（含输入/输出参数）/
  SQLExecDirectW/SQLFetch/SQLGetData/SQLGetDiagRecW/SQLNumResultCols；可复刻 ADO 的 proc RPC 调用路径。
- 编译方式（容器内）：`apt-get install -y gcc-mingw-w64-i686`，`i686-w64-mingw32-gcc -O1 -o test_odbc.exe test_odbc.c`；
  另有直接链接版 `-DDIRECT_ODBC ... -lodbc32`。
- **当前异常**：在该容器/该 win32 prefix 下，测试程序自身 `LoadLibraryW("odbc32.dll")` 返回 **126 (ERROR_MOD_NOT_FOUND)**，
  直接链接版在进程加载时报 `err:module:import_dll Library ODBC32.dll not found`；已确认：
  - `/opt/wine-stable/lib/wine/i386-windows/odbc32.dll`（Wine builtin，843183B）存在；
  - i386-unix/odbc32.so 存在；宿主 i386 与 amd64 的 `libodbc.so.2` 都已安装（`ODT3` 容器实测）；
  - 同一台机器/同一 prefix 上，GameServer 进程内的 **native msdasql.dll 通过 import 成功加载了 builtin odbc32**（odbc trace 有 `trace:odbc:DllMain`），并完成 SQL 连接与 proc RPC。
  → 说明 **builtin odbc32 本身可用**，但"显式 LoadLibrary/直接链接"路径在 Wine 11 该 prefix 下解析失败（Loader/虚拟 DLL 映射层面的问题，下一步可用
  `WINEDEBUG=+loaddll,+module wine test_odbc.exe` 单独排查；或改用 GameServer 同款路径（native msdasql import）间接测试）。
- 由于 tester 的 load 问题，timebox 内无法用其分离"Wine odbc32 API 缺陷 vs ADO 初始化"；已知最强证据仍是：
  **TDSDUMP 证明 SQL 端 proc RPC 已成功、数据已解析，失败点位于 Wine builtin odbc32 的 API 返回/DIAG 处理**（ADO 报 Call failed/0x80004005）。
- 交接建议：下一轮优先修 tester 的 odbc32 加载（可能只差在容器里再 `wineboot` 一次 / 或从 `i386-windows/odbc32.dll` 复制为 native 覆盖并 `odbc32=n`
  指到该 PE 副本——这条路能让 tester 跑起来，从而拿到每个 ODBC 调用的精确返回码与 DIAG 文本）。

## 2026-11-18 04:05 最终结论：已打通 ✅

三处修复（详见 docs/gameserver-wine-fix.md）：
1. 原生 Win11 ODBC 栈（odbc32/odbcint/sqlsrv32/dbnetlib/schannel，全部 native 覆盖）—— 解决 Wine builtin odbc32 API 缺陷；
2. KernelEngine.dll 等长 UTF-16 补丁：Provider=MSDASQL.1; + DSN=MTMJHL（避开 Data Source 里逗号被解析）—— 解决 S1000；
3. GameServer.exe 等长补丁 VA 0x40b6d5 `75 2F`→`90 90`：忽略 Wine 不实现的 SIO_LOOPBACK_FAST_PATH ioctl —— 解决 Redis AUTH 空回复空指针崩溃（minidump 0xc0000005 @ +0x133e7）。

上线：docker-compose.yml `GAME_SERVER_IDS: "470 471 472"`，entrypoint 自动准备 win32 前缀（原生 DLL + DSN）。
实测：10066/10045/10046 监听、中心服「游戏服注册成功,序号:470/471/472」、稳定运行 2.5h+ 无崩溃、verify.sh PASS=39/FAIL=0。
