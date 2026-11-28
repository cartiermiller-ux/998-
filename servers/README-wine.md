#!/bin/bash
# ============================================================================
# mtmjhl-servers Wine 容器运行环境说明（wine-svc 交付）
# ============================================================================
# 镜像:   mtmjhl-servers:latest   (ubuntu 22.04 + WineHQ wine-11.0 stable + winetricks + Xvfb)
# 前缀:   /opt/wineprefix    win64  -> 3 个 Go 服务 (server_centre/login/hall)
#         /opt/wineprefix32  win32  -> GameServer.exe (x86 MFC140; MDAC 2.8 ADO)
# 日志:   /var/log/mtmjhl/*.log   (bind mount -> /www/docker/mtmjhl/log/servers)
# 数据:   /opt/hp                (bind mount -> /www/docker/mtmjhl/servers/hp)
#
# 重要环境变量（entrypoint 已内置默认值）:
#   WINEDLLOVERRIDES="mscoree,mshtml=;msado15,oledb32,oledb32r,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n"
#     - mscoree,mshtml= 必加！否则 wineboot 会卡在 mono/gecko 对话框（无头环境 100% 挂起）
#     - 其余为 GameServer 的 MDAC 原生 DLL 覆盖（3 个 Go 服务不受影响）
#   WINEARCH 由 entrypoint 按 prefix 自动设置（win64 / win32），不能全局固定
#
# 启动命令（entrypoint 内部等价逻辑）:
#   Xvfb :99 -screen 0 1024x768x24 -nolisten tcp &
#   # Go 服务 (win64)
#   (cd /opt/hp/login && WINEARCH=win64 WINEPREFIX=/opt/wineprefix wine server_centre.exe) &
#   (cd /opt/hp/login && WINEARCH=win64 WINEPREFIX=/opt/wineprefix wine server_login.exe) &
#   (cd /opt/hp/login && WINEARCH=win64 WINEPREFIX=/opt/wineprefix wine server_hall.exe -1) &
#   # 游戏服 (win32)
#   (cd /opt/hp/Unicode && WINEARCH=win32 WINEPREFIX=/opt/wineprefix32 wine GameServer.exe /ServerID:470) &
#
# 实际监听端口（已验证）:
#   8410 Correspond   8411 RPC   8550 CorrespondOut   18400 登录服(客户端入口!)
#   18420 HallSvr -1  18421/8421 需再起 server_hall.exe -2
#   10001-10067 / 10520-10567  GameServer 端口（来自 THPlatformDB.GameRoomInfo.ServerPort）
#   [8400 无进程监听：ServerParameter.ini 的 [LogonServer] 8400 是旧 C++ 服务遗留，Go 版登录服监听 18400]
#
# 宿主机准备（一次）:
#   1) win64 prefix: 容器内首次启动会自动 wineboot；本环境的 prefix 已含 vcrun2022(win64+x86)
#   2) win32 prefix: 需要 MDAC 2.8 + vcrun2022，见 setup_prefix32.sh；目录 /www/docker/mtmjhl/servers/wineprefix32
#
# 已确认工作:
#   - 3 个 Go 服务在 Wine 11 下完整运行：监听 8410/8411/8550/18400/18420，连接 SQL Server(172.29.0.10:1433)
#     与 Redis(172.29.0.11:6379) 成功，大厅注册公告 IP=38.14.197.87:18420，彩金/榜单数据正常。
#   - 客户端登录入口 = 38.14.197.87:18400（server_login 日志「开始监听客户端连接 :18400」，
#     config.ini 原厂 LogSvrIp=47.101.130.34 即该服务对外公告 IP）。
#
# GameServer 状态（已知限制，待续）:
#   - 依赖链已打通到 ADO：Wine + MDAC 2.8 的 msado15 / oledb32 / sqloledb / dbnetlib 均可加载，
#     GameServer 进程能正常启动 MFC 界面循环（RSS ~29MB），但 ADO 打开连接时报:
#       [DBNETLIB][ConnectionOpen (SECCreateCredentials()).]SSL Security error.
#     Wine 的 SSPI/schannel 无法满足 MDAC 2.8 dbnetlib 的 TLS 凭据创建（SQL Server 2019 要求 TLS1.2）。
#   - GameServer 因此未监听 10066、未向 centre 注册（centre.log 无「游戏服注册」）。
#   - 后续攻坚方向（按优先级）:
#       A) 用 FreeTDS + MSDASQL 替代 SQLOLEDB：
#          apt install unixodbc tdsodbc freetds-bin
#          /etc/odbcinst.ini: [FreeTDS] Driver=/usr/lib/x86_64-linux-gnu/odbc/libtdsodbc.so
#          /etc/odbc.ini: [172.29.0.10,1433] Driver=FreeTDS Server=172.29.0.10 Port=1433 TDS_Version=7.4
#          wine reg add 'HKCR\SQLOLEDB.1\CLSID' /ve /d '{C8B522CB-5CF3-11CE-ADE5-00AA0044773d}' /f
#          WINEDLLOVERRIDES 追加 ;odbc32=b  (Wine builtin odbc32 -> unixODBC)
#       B) 或二进制补丁 KernelEngine.dll: UTF-16 的 "SQLOLEDB.1" 10 字符 == "MSDASQL.1" 10 字符，
#          可直接等长替换后配合上面的 DSN（不依赖 SQLOLEDB/dbnetlib/TLS）。
#       C) 或给 SQL Server 容器换 2017-latest（对老 TDS/TLS 更宽容；需 db-web 重新还原 5 库）。
#
# 内存参考（实测 RSS）:
#   server_centre ~65-100MB, server_hall ~31MB, server_login ~20MB, wineserver ~14MB
#   wine 基础设施(services/explorer/winedevice 等) ~60MB
#   GameServer.exe 进程 ~29MB（未计其依赖 DLL）
# ============================================================================

## 附：GameServer 若后续打通，正式启用所需的最小变更清单（模板）
> 当前正式容器 GAME_SERVER_IDS 为空；以下为打通后需要做的全部改动（避免遗漏）。详细证据/诊断见同目录 GAMESERVER-NOTES.md。

1) **镜像 Dockerfile 增量**（运行期依赖）：
   ```
   RUN dpkg --add-architecture i386 && apt-get update \
    && apt-get install -y --no-install-recommends unixodbc:i386 tdsodbc:i386 libodbc2:i386 unixodbc tdsodbc \
    && rm -rf /var/lib/apt/lists/*
   ```
2) **compose 挂载/环境**（servers 段）：
   ```yaml
   environment:
     GAME_SERVER_IDS: "470"           # 先单实例验证，再 471 472 372
     WINEPREFIX32: /opt/wineprefix32
     WINEDLLOVERRIDES: "mscoree,mshtml=;msado15,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n;msdasql=n;odbc32=b"
   volumes:
     - ./servers/wineprefix32:/opt/wineprefix32
   ```
   （若最终选 native Windows ODBC 路线，WINEDLLOVERRIDES 改为 odbc32=n,odbcint=n,sqlsrv32=n,dbnetlib=n，并在 prefix32 里放 Win11 的 sqlsrv32/odbc32 并用注册表 DSN，见 GAMESERVER-NOTES.md）
3) **ODBC 配置**（镜像内/挂载均可）：`/etc/odbcinst.ini` 指向 `/usr/lib/i386-linux-gnu/odbc/libtdsodbc.so`；`/etc/odbc.ini` 建 DSN
   `[172.29.0.10,1433] Driver=FreeTDS Server=172.29.0.10 Port=1433 TDS_Version=7.4 ClientCharset=UTF-8 Database=THPlatformDB`
   （Wine builtin odbc32 不支持 Initial Catalog，因此 DSN 的 Database 目前写死一个库；多库方案见 GAMESERVER-NOTES）
4) **win32 prefix**：按 `setup_prefix32.sh` 重建（vcrun2022 + mdac28 + 注册 msado15/msdaps/oledb32/msdasql/msdaosp/sqloledb）。
5) **KernelEngine.dll**：当前为 MSDASQL.1 等长补丁版（`Provider=SQLOLEDB.1;`→`Provider=MSDASQL.1;;`，文件大小不变）；原版 `.orig` 可回滚。
6) **entrypoint**：已支持双 prefix（win64=Go 服务，win32=GameServer）与 GAME_SERVER_IDS；
   注意当前默认 WINEDLLOVERRIDES 不含 `msdasql=n;odbc32=b`（GameServer 的 FreeTDS 路线需要），**启用前需把它加入默认值或 compose env**。
7) **验收标准**：容器内 `ss -lnt` 出现 10066（470）/10045（471）/10046（472）；`log/servers/centre.log` 出现「游戏服注册」；
   客户端能进入麻将胡了房间；无 `[FreeTDS]`/`[unixODBC]`/`0x80004005` 报错。
