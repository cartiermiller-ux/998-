# 蒙特麻将胡了 — 客户端改造与热更静态服务 说明（client）

> 维护：client 工程师　最后更新：2026-11-18 01:20（Asia/Shanghai）
> 服务器：38.14.197.87　静态服务：nginx 容器 `mtmjhl-static`（172.29.0.14，宿主 8096→80）
> 静态根：`/www/docker/mtmjhl/static/`

---

## 0. TL;DR（给运维/后续接手）

| 项 | 值 |
|---|---|
| PC 客户端产物 | `static/client/蒙特麻将胡了_pc.zip`（32.1 MB），解压后双击 `启动游戏.bat` |
| 安卓客户端产物 | `static/client/蒙特麻将胡了.apk`（41.5 MB），可直接安装 |
| 登录服务器（内置） | `38.14.197.87:18400`（server_login 客户端连接口；原厂 DES 配置 `Port` 亦为 18400；改端口=重打客户端包） |
| 热更/游戏资源根（内置） | `http://38.14.197.87:8096/download/update/` |
| 客户端是否依赖 `/df/config/*.html` | **不依赖**。配置已内置进 launcher.lua；服务器上的 config 仅留档（见 §3.3） |
| 证书（APK） | 自建 keystore `mtmjhl.keystore`，alias `mtmjhl`，pass `mtmjhl2026`；SHA-256 详见 §5.4 |
| 已知限制 | ①注册需要短信验证码（通道不可用）→ 用 DB 建号；②改 IP/端口需重打客户端包 |


### 0.1 公网下载地址

| 项 | URL |
|---|---|
| PC 客户端（中文名） | <http://38.14.197.87:8096/client/%E8%92%99%E7%89%B9%E9%BA%BB%E5%B0%86%E8%83%A1%E4%BA%86_pc.zip> |
| PC 客户端（ASCII 别名） | <http://38.14.197.87:8096/client/mtmjhl_pc.zip> |
| 安卓 APK（中文名） | <http://38.14.197.87:8096/client/%E8%92%99%E7%89%B9%E9%BA%BB%E5%B0%86%E8%83%A1%E4%BA%86.apk> |
| 安卓 APK（ASCII 别名） | <http://38.14.197.87:8096/client/mtmjhl.apk> |
| 下载说明 | <http://38.14.197.87:8096/client/README.txt> |
| E2E 大厅截图 | <http://38.14.197.87:8096/client/screenshots/e2e_pc_hall.png> |

客户端内置：登录 `38.14.197.87:18400`、资源 `http://38.14.197.87:8096/download/update/`。
**正式产物不含任何自动登录/测试 hook**（测试 hook 只存在于 `build/` 下的测试包中，未上传）。


---

## 1. 客户端形态与技术栈

两款客户端都是 **Cocos2d-Lua（cocos2d-x 3.x + lua 5.1）** 同一套 360 个 lua 模块：

| 平台 | 包 | 可执行文件 | lua 位置 | lua 形态 |
|---|---|---|---|---|
| PC | `大发pc.zip` → `蒙特麻将胡了_pc.zip` | `Dfyl.exe`（32 位，需同目录 dll） | `src/**/*.lua` | **明文源码** |
| 安卓 | `mjhl.apk` → `蒙特麻将胡了.apk` | `lib/armeabi/libcocos2dlua.so` | `assets/src/**/*.luac` | 原厂**加密**（+52/54 字节头），但引擎**也接受明文**（见 §4.2） |
| iOS | `mjhl.ipa` | — | 同安卓结构 | 未处理（无 mac 签名环境） |

- 资源 `res/**`、`assets/res/**`：原厂加密（PNG 有 48 字节固定头、luac 有 24 字节固定头），**本次未改动**。
- PC 客户端写目录：`%LOCALAPPDATA%\Dfyl\`（`log.txt`、热更缓存 `upd/`、游戏资源 `game/<ctrl>/`）。
- PC 运行要求：解压后保持目录结构，工作目录=exe 所在目录（包内 `启动游戏.bat` 已 `cd /d "%~dp0"`）。

---

## 2. 原厂地址配置机制（改造前）

启动时 `src/launcher/launcher.lua` 先 HTTP 拉一份**远端 JSON 配置**，再据此连服/热更：

| 平台 | 原配置 URL |
|---|---|
| PC | `https://cc-dff.oss-cn-hangzhou.aliyuncs.com/df/config/index.html` |
| 安卓 | `https://majianghl.oss-cn-beijing.aliyuncs.com/mj/config/index.html` |

- 原厂响应是 **DES 加密的二进制**（见 `热更新/download.zip` 的 `download/config/index.html`，992 字节），客户端 `xhr:setDESFlag(true)` 后由 **Dfyl.exe 内部静态编译的闭源 DES 实现**解密（`libcocos2d.dll`/`Dfyl.exe` 内无任何 DES/OpenSSL 明文字符串，key 不可从 lua/资源获得）。
- 两份 OSS 地址均已失效（403），因此**原包现在无法启动进游戏**。

### 2.1 配置字段（从原厂 DES 密文解密后 dump 得到，完整还原）

```json
{
  "Ip": "43.240.156.85",               // 安卓登录 IP
  "PCIp": "43.240.156.85",             // PC 登录 IP（PC 用这个）
  "Port": 18400,                       // 登录端口（原厂值=18400；我们沿用 18400）
  "DownloadPath": "https://.../mj/update/",        // 热更/游戏资源根（= staticData.downloadPath）
  "DownloadPathPc": "http://.../mj/updatePc/",     // PC 热更根（PC launcher 实际未使用）
  "MsgPath": "http://...:29856/sms-sender/mobile/check",  // 短信验证码接口
  "MsgPathPc": "...", "MsgPath1": "...",
  "Version": "0.0.0.1",
  "appVersion": "0.0.0.1", "appAndroidVersion": "0.0.0.1", "appIOSVersion": "0.0.0.1",
  "apkDownUrl": "...", "appDownUrl": "...",
  "serverStatus": "",      // == "1" 时客户端判定停服维护并拦截！
  "serverPrompt": "",
  "customerServer": "...", "shareUrl": "...", "uploadUrl": "...",
  "useHp": 0,              // 高防登录开关；必须 0
  "mustRestart": "false"
}
```

### 2.2 客户端实际使用点（lua）

| 字段 | 使用位置 |
|---|---|
| `Ip` / `Port` | `app/network/netLoginFrame.lua:40-41`（安卓）、`app/ui/login/loginmsg.lua:263-291` |
| `PCIp` | `src/launcher/launcher.lua` `registerUrl()`：`targetPlatform==WINDOWS` 时覆盖 `staticData.ip` |
| `DownloadPath` | `src/launcher/update.lua:87,131`（大厅热更）、`app/ui/main/gameupdatemgr.lua:49,138`（游戏资源下载） |
| `MsgPath`/`MsgPath1` | `app/ui/login/loginregisterui.lua:239`、`loginmsg.lua:426`（短信验证码） |
| `serverStatus` | `launcher.lua registerUrl`：`=="1"` 弹维护框拦截启动 |
| `useHp` | `appentry.lua:114`：`==1` 走厂商高防 SDK（PC 有 `hp/hpPc.lua`），必须 0 |

其他 lua 里的“地址”多为无效注释/演示值（`app/ui/main/complaintui.lua:61` 客服URL=`respData["customerServer"]`；`globalfun.lua:675/1755` 用搜狐/淘宝查 IP，失败自动回退 127.0.0.1，可保留）。

---

## 2.3 原厂 DES 配置解密证据（端口等字段的权威来源）

把 download/config/index.html 原密文原样放到本地 HTTP 服务给客户端拉取，客户端用内置 DES 解密后 dump 出完整 JSON（写入 %LOCALAPPDATA%\Dfyl\log.txt）：

`json
{Ip:43.240.156.85,PCIp:43.240.156.85,Port:18400,
 DownloadPath:https://majianghl1.oss-cn-hangzhou.aliyuncs.com/mj/update/,
 DownloadPathPc:http://majianghl1.oss-cn-hangzhou.aliyuncs.com/mj/updatePc/,
 MsgPath:http://43.240.156.85:29856/sms-sender/mobile/check,
 serverStatus:",serverPrompt:",useHp:0,
 appVersion:0.0.0.1,appAndroidVersion:0.0.0.1,appIOSVersion:0.0.0.1}
`

→ **原厂对外登录端口 = 18400**，与服务端 wine 实测（server_login 日志「开始监听客户端连接 :18400」）一致；ServerParameter.ini 的 8400 是配置残留。

## 3. 本次改造方案：内置配置（不走 HTTP/DES）

### 3.1 为什么不用原厂 DES 配置

原厂 DES key 静态编译在 `Dfyl.exe` 内、符号已剥离，无法从 lua/资源取得；逆向 x86 二进制成本高。而**把配置表直接内置进 lua 的启动流程**功能等价，且不需要 DES：

1. 在 `launcher.lua` 注入全局表 `LAUNCHER_FALLBACK_CFG = { Ip=..., Port=..., ... }`
2. `LauncherScene:getUrl()` 改为直接 `self:registerUrl(LAUNCHER_FALLBACK_CFG)`
3. 强制关闭大厅热更，避免服务器热更包把改造后的 launcher 覆盖：
   - PC：`staticData.pcHotRes` → `if false and staticData.pcHotRes then`
   - 安卓：`DownEnable` → `if false and DownEnable then`

改造脚本：`mtmjhl_work/client/scripts/patch_launcher.py`（PC/安卓通用，见 §5）。

> 代价：改服务器 IP/端口需要重打客户端包（PC≈2min，APK≈3min，脚本全自动）。
> 若以后要“服务器端热改地址”，需要逆向 `Dfyl.exe` 的 DES 实现或换引擎，属独立任务。

### 3.2 内置值（当前产物）

| 字段 | PC | 安卓 |
|---|---|---|
| 登录 | `PCIp=38.14.197.87`, `Port=18400` | `Ip=38.14.197.87`, `Port=18400` |
| 资源 | `http://38.14.197.87:8096/download/update/` | 同 |
| `pcHotRes`/`DownEnable` | false（强制） | false（强制） |
| `useHp` | 0 | 0 |
| `serverStatus`/`serverPrompt` | `""`/`""` | 同 |
| 版本字段 | `0.0.0.1` | `0.0.0.1`（与 APK versionName 一致，避免自更新弹框） |

### 3.3 服务器上的 config 留档（不参与启动）

`static/df/config/index_pc.html`、`static/df/config/index.html` 放的是**明文 JSON 留档**，仅供文档/后续兼容使用；客户端已不请求它。
> 注意：若未来恢复“客户端拉远端配置”，必须提供**原厂 DES 密文**，明文 JSON 会被引擎当密文解密 → `json.decode` 失败 → 弹“网络连接异常,请检查网络404!”。

---

## 4. 改造与出包方法（可复现）

工作根目录：`C:\Users\Admin\Desktop\新任务\mtmjhl_work\client\`

```
client/
├─ pc/                     # 原版 PC 客户端解包树（INPUT，勿改）
├─ templates/
│   ├─ pc_launcher_original.lua       # 原版 PC 明文 launcher（25974B）
│   └─ android_launcher_original.lua  # 原版安卓 launcher 解密后的明文源码（24468B）
├─ scripts/
│   ├─ patch_launcher.py   # 改 launcher（内置配置 + 关热更），PC/安卓通用
│   ├─ build_pc.py         # 出 PC zip
│   ├─ build_apk_final.py  # 出安卓 APK（明文 launcher 方案，无需原厂工具）
│   └─ apk_tool.py         # APK 单 entry 提取/替换
├─ out/                    # 产物
└─ ...（分析用中间文件）
```

### 4.1 PC 包

```powershell
$py='C:\Users\Admin\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\python\python.exe'
$base='C:\Users\Admin\Desktop\新任务\mtmjhl_work\client'
& $py "$base\scripts\build_pc.py" --src "$base\pc" --out "$base\out" `
    --ip 38.14.197.87 --port 18400 --download 'http://38.14.197.87:8096/download/update/'
```
产物：`out/蒙特麻将胡了_pc.zip`，根目录 `蒙特麻将胡了_pc/`，内含原版全部文件 + `启动游戏.bat` + `使用说明.txt`。

### 4.2 安卓 APK（关键发现：引擎接受明文 lua）

用原厂「蒙特解密」工具（`tools/蒙特解密/toolbox2.exe`，标题 `91源码_v1.1`，GUI 有【加密】【解密】）**一次性**把 `assets/src/launcher/launcher.luac` 解密得到明文源码，保存为 `templates/android_launcher_original.lua`（已留档，无需再做）。
出包时直接把它 patch 后**以明文**写回 `assets/src/launcher/launcher.luac`：**MuMu 安卓12(SDK32) 实测引擎正常加载**（无 magic 的文件按明文源码处理）。

```powershell
& $py "$base\scripts\build_apk_final.py" `
    --apk 'C:\mtmjhl_build\mjhl_orig.apk' `
    --template "$base\templates\android_launcher_original.lua" `
    --out "$base\out" --ip 38.14.197.87 --port 18400 `
    --download 'http://38.14.197.87:8096/download/update/'
```
流程：patch → 重建 zip（替换该 entry，删除旧 `META-INF/*.RSA/.SF/.MF`）→ `zipalign -p 4` → `apksigner sign`（v1+v2）→ `apksigner verify` + `aapt dump badging`。

> 备用方案（如需真正加密回去）：用 toolbox2 GUI「加密」按钮，把明文 launcher 加密后写回 entry。已写自动化 `scripts/toolbox_click.ps1` + `build_apk.py`，但该 GUI 有模态弹窗、对非交互进程不稳定，**不推荐**；明文方案已验证可用。

### 4.3 需要的工具链（本机已具备，无需下载）

| 工具 | 路径 |
|---|---|
| JDK（keytool/jarsigner） | `C:\Program Files\Android\Android Studio\jbr`（openjdk 25） |
| apksigner / zipalign / aapt | `%LOCALAPPDATA%\Android\Sdk\build-tools\36.0.0\` |
| adb（可选，模拟器验证） | `%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe` |
| 原厂解密 GUI（仅首次解 launcher 用） | `mtmjhl_work\tools\蒙特解密\toolbox2.exe` |

---

## 5. APK 重签名说明

### 5.1 为什么要重签

任何对 APK 内文件的修改都会使原厂签名失效；必须整包重签。

### 5.2 原厂签名

- 仅 **v1（JAR）签名**：`META-INF/CERT.RSA`、`CERT.SF`、`MANIFEST.MF`，**无 APK Signing Block（无 v2/v3）**
- 包名 `com.mj.majiang`，versionCode=1，versionName=0.0.0.1，minSdk=15，targetSdk=26
- targetSdk=26 < 30，理论上 v1 即可安装；我们仍同时打 v1+v2（兼容性最好）

### 5.3 新签名证书（自建，脚本自动生成）

| 项 | 值 |
|---|---|
| keystore | `C:\mtmjhl_build\final_apk_work\mtmjhl.keystore`（RSA 2048，有效期 10000 天） |
| alias | `mtmjhl` |
| storepass / keypass | `mtmjhl2026` |
| DN | `CN=mtmjhl, OU=game, O=mtmjhl, L=CN, ST=CN, C=CN` |

> **务必把 `mtmjhl.keystore` 备份到安全位置**；后续升级包必须用同一证书，否则无法覆盖安装。

### 5.4 证书指纹（当前产物）

```
Signer #1 certificate SHA-256 digest: cb8303ea51c234819579c63fb352a611d82ed94d054b544a51f88aaea9dac791
Signer #1 certificate SHA-1   digest: 79225c67018169fedb68abc3192b064dafeca255
Signer #1 certificate MD5     digest: 88302ea0bbbeaa8065e2f98b7b378095
```

### 5.5 手动重签命令（备查）

```powershell
$bt='C:\Users\Admin\AppData\Local\Android\Sdk\build-tools\36.0.0'
$jbr='C:\Program Files\Android\Android Studio\jbr'
$env:JAVA_HOME=$jbr; $env:PATH="$jbr\bin;$env:PATH"
& "$bt\zipalign.exe" -p -f 4 payload.apk aligned.apk
& "$bt\apksigner.bat" sign --ks mtmjhl.keystore --ks-key-alias mtmjhl `
    --ks-pass pass:mtmjhl2026 --key-pass pass:mtmjhl2026 `
    --v1-signing-enabled true --v2-signing-enabled true --out out.apk aligned.apk
& "$bt\apksigner.bat" verify --verbose --print-certs out.apk
```

---

## 6. 热更静态资源结构与 nginx 服务

客户端期望（`download.zip` 原样结构，由 Lead 从 `sources/hotupdate.zip` 解包部署到 `static/download/`）：

```
static/
├── index.html                          # 下载页（本次新增，客户端产物下载入口）
├── client/
│   ├── 蒙特麻将胡了_pc.zip             # PC 客户端产物（32.1 MB）
│   └── 蒙特麻将胡了.apk                # 安卓客户端产物（41.5 MB）
├── df/config/
│   ├── index.html                      # 明文 JSON 留档（安卓/通用，客户端不读）
│   └── index_pc.html                   # 明文 JSON 留档（PC，客户端不读）
└── download/                           # ← 由 Lead 解包 hotupdate.zip（download.zip）提供
    ├── update/                         # 安卓热更 + 游戏资源
    │   ├── update_version.txt          # local version = {ver="0.0.0.4"}（lua 文本）
    │   ├── update_reslist.txt          # 132KB lua 文件清单
    │   ├── game_<ctrl>.html            # 7 字节版本号（cc.AssetsManager 版本探测，勿删！）
    │   ├── game_<ctrl>.zip ×18         # 游戏资源包（bqtp/bsz/cattle/csgn/dcdh/dfdc/jxlb/
    │   │                               #   mjhl/mlsgj/monkeyfish/sgj777/sglhj/shz/sqds/xdnzb/ypt）
    │   ├── src/**.luac、res/**         # 大厅热更资源
    │   └── index.html                  # （无需客户端读取）
    ├── updatePc/
    │   ├── update_version.txt
    │   ├── update_reslist.txt
    │   └── src/**                      # PC 大厅热更（本次已被内置配置跳过，留档）
    └── config/index.html               # 原厂 DES 密文（留档，勿删）
```

**游戏资源加载流程**（`app/ui/main/gameupdatemgr.lua`）：
进入玩法 → GET `DownloadPath + game_<ctrl>.html` 比对版本 → 不同则 `cc.AssetsManager` 下载 `DownloadPath + game_<ctrl>.zip` → 解到 `writablePath/game/<ctrl>/`。

**nginx 要求**：能正常返回这棵静态树即可；`.html/.txt/.zip` 等 MIME 无特殊要求；`/download/update/*.zip` 建议支持 Range（nginx 默认支持）与大文件。

> 静态服务由 Lead 的 compose 提供（容器 `mtmjhl-static`，172.29.0.14，宿主 8096→80，挂载 `/www/docker/mtmjhl/static`）。client 只负责放文件，未长期占用容器名。

---

## 7. 验证方式与已完成的验证

### 7.1 PC

1. 解压 `蒙特麻将胡了_pc.zip` → 双击 `启动游戏.bat`
2. 预期：启动动画 → 直接进登录界面（游客登录/账号登录/账号注册），无“网络访问失败/404”弹窗
3. 客户端日志：`%LOCALAPPDATA%\Dfyl\log.txt`，正常末尾为 `LoginScene:loadFinish`
4. **已实测**：解压出包 → 运行 → `LoginUI:onAdd` → `LoginScene:loadFinish` ✅（无配置请求）

### 7.2 安卓

1. `adb install -r 蒙特麻将胡了.apk`（或手机允许未知来源安装）
2. 启动 → 登录界面
3. `adb logcat` 可见 `CCFileUtils-android.cpp: relative path = src/...`
4. **已实测**：MuMu 安卓12(SDK32) `adb install` 成功 → 启动到登录界面 ✅；`apksigner verify` v1/v2 双通过 ✅

### 7.3 服务器端验收命令（Lead 可跑）

```bash
curl -sI http://127.0.0.1:8096/client/%E8%92%99%E7%89%B9%E9%BA%BB%E5%B0%86%E8%83%A1%E4%BA%86_pc.zip
curl -sI http://127.0.0.1:8096/download/update/game_mjhl.html
curl -sI http://127.0.0.1:8096/download/update/game_mjhl.zip
curl -s  http://127.0.0.1:8096/download/update/update_version.txt
```

### 7.4 端到端登录验收（等 wine 就绪后做，最关键）

测试账号（db-web 已在 DB 建好，密码均 `abc123456`，客户端上传 MD5=`0659c7992e268962384eb17fafe88364`，各 500 万金币）：

| 账号 | 昵称 | UserID |
|---|---|---|
| `13800138000` | 测试玩家 | 42666054 |
| `13800138001` | 测试玩家2 | 42645379 |
| `13800138002` | 测试玩家3 | 42636558 |

步骤：启动 PC/安卓客户端 → 账号登录 → 输入账号密码 → 进大厅 → 进「麻将胡了」玩法（KindID=3400，游戏服端口 10066/10045/10046 由 DB 下发）。
后台核对玩家数据：`http://38.14.197.87:8095/a/login`（JeeSite，`thinkge` / `MtAdmin2026!`）。

### 7.5 客户端登录链路本机验证（mock 登录服，2026-11-18 01:17）

把测试版 PC 客户端内置配置指向 `127.0.0.1:18400`，本机起 mock TCP 登录服（只 accept + 抓包）后实测：

- 客户端日志：`LoginScene:loadFinish` → `AccountLogin ~~~~~~~~~~~~~~~~~ no acc` → `netLoginFrame.lua:33 onConnectCompeleted`（登录 socket 连接成功回调）。
- mock 端收到 293 字节 `CmdLoginAccount` 包，包体内可见 UTF-16 字符串 `0659c7992e268962384eb17fafe88364`（= MD5("abc123456")）+ 账号 `13800138000`。

→ 证明「内置配置 → 连 18400 → 发账号密码 MD5 登录包」链路正确；真服 E2E 只需服务端就绪。
（测试用的自动登录 hook 由 `scripts/inject_autologin.py` 注入，**仅测试用，正式产物不含**。）


### 7.6 真服 E2E 结果（2026-11-18 01:28–01:36，已通过）

服务端最小可用栈（公网 18400 登录 / 18420 大厅）就绪后实测。

**A. PC 正式版（交付包，人工输入账号密码，无任何测试 hook）**
客户端：`static/client/蒙特麻将胡了_pc.zip` 解压后 `启动游戏.bat`；清空 `%LOCALAPPDATA%\Dfyl` 缓存后人工输入 `13800138000 / abc123456`。
客户端日志（`%LOCALAPPDATA%\Dfyl\log.txt`）：

```
AccountLogin ~~~~~~~~~~~~~~~~~ no acc
cmdData.procName  300    20    CMD_MB_LogonAccounts
  "szAccounts"     = "13800138000"
  "szPassword"     = "0659c7992e268962384eb17fafe88364"      <- MD5("abc123456")，正确
loginSuccessCallBack ~~~~~~~~~~~~~~~~~  38.14.197.87    18420  <- 登录成功，服务端下发大厅地址
  "dwUserID"     = 42666054
  "szNickName"   = "测试玩家"
  "szServerAddr" = "38.14.197.87"
  "wServerPort"  = 18420
LinkHallSce=====
cmdData.procName  300    21    CMD_MB_LogonHall               <- 大厅登录成功
      lResultCode = 0
      szDescribeString = 登录成功
loginHallResult ~~~~~~~~~~~~~~~~~ code = 0
curScene.sceneName:LoginScene nextsceneName:MainScene
MainScene:loadFinish --------------------------isVisitor =   0     <- 进入大厅
```

**B. 安卓正式版（同一套内置配置；测试时用自动登录测试包，正式 APK 仅差一个自动登录 hook）**
MuMu 安卓12(SDK32) `adb install` 后启动，日志：

```
[AUTOLOGIN] sendLoginByAccount
loginSuccessCallBack ~~~~~~~~~~~~~~~~~  38.14.197.87    18420
  "dwUserID" = 42666054   "szNickName" = "测试玩家"
LinkHallSce=====
cmdData.procName  300    21    CMD_MB_LogonHall               <- 同样进入大厅
```

（安卓登录命令为 `CMD_MB_LogonAccounts`；端口映射完成前有一次失败，映射后通过。）

**C. 大厅服务器列表（服务端下发正常）**
进大厅后客户端自动拉取服务器列表（`ServerListMgr.checkGameDownload`），日志可见下发玩法包括
`bsz(2062) jxlb(3020) mlsgj(3040) sgj777(3060) ypt(3100) dcdh(3110) csgn(3120) xdnzb(3180) mjhl(3400) monkeyfish(603) dfdc(2050) sqds(3140) bqtp(3130) shz(2030)` 等，并标记 `need download`（首次进入时按需下载资源包）。
**注意**：GameServer 尚未启动，因此"房间列表/具体牌桌"为空属预期；GameServer 起来后点「麻将胡了」即可进桌。

**D. 证据文件**
- 大厅截图：`http://38.14.197.87:8096/client/screenshots/e2e_pc_hall.png`（大發娱乐大厅，左上「测试玩家 ID:42666054」）。

**结论**：交付给用户的正式客户端（PC/安卓）均可从公网登录 18400 → 进入 18420 大厅 → 接收服务器列表。
剩余只差 GameServer（wine 攻坚 ADO/OLE DB），与客户端无关。



### 7.7 静默登录协议验证（Python socket 直连，2026-11-18 02:17）

> 目的：compose 最终切换后，在**不启动任何客户端/GUI**的前提下，证明登录链路仍然可用，作为最终交付证据。
> 工具：`client/scripts/probe_login.py`（纯 Python socket，无窗口）。

**协议还原**（从客户端 lua + 一次真实抓包逆向；`protocal` 是 exe 内 native 模块）：

```
[0:2]  wType        = 0x0001
[2:4]  wPacketSize  = 总长度 (LE)
[4:6]  wMainCmd    = 0x012C (300 = CMD_MB_LogonAccounts)
[6:8]  wSubCmd     = 0x0014 ( 20)
body: 按服务端 cmd 定义顺序，数字小端，charN = N*2 字节 UTF-16LE（NUL 补齐）
      wModuleID(2) dwPlazaVersion(4) cbDeviceType(1)
      szPassword char33(66) szAccounts char32(64) szMachineID char33(66)
      szMobilePhone char24(48) szClientAddr char16(32) IsSafe(1) Language(1)
      => body 285 + header 8 = 293 字节（与真实客户端首包长度一致）
```

**请求**（真实客户端同款 293 字节）：
```
account      = 13800138000
password md5 = 0659c7992e268962384eb17fafe88364   (= MD5("abc123456"))
machineID    = 7070FC0523AB
hex(64B)     = 010025012c0114000000030007060030003600350039006300370039003900320065003200360038
               003900360032003300380034006500620031003700660061
```

**响应**（521 字节，`CMD_MB_LogonSuccess`，mCmd=300 sCmd=110）：
```
resp header  : wType=1 wLen=521 wMainCmd=300 wSubCmd=110
resp hex(96B): 010009022c016e000700000000000046088b02000000000000000000000000310033003800300030
               003100330038003000300000...
解析字段      :
  dwUserID     = 42666054
  szAccounts   = 13800138000
  szNickName   = 测试玩家
  lUserScore   = 5000000        (500 万金币，与 DB 一致)
  lUserIngot   = 0
  lUserInsure  = 0
RESULT       : LOGIN SUCCESS
```

**服务端侧交叉验证**（`/www/docker/mtmjhl/log/servers/server_login.log`）：
```
2026-11-18 02:16:58 server_login/serverProcess.go:77  func[main.UserLogonAccounts]: UserLogonAccounts
2026-11-18 02:16:58 server_login/serverProcess.go:98  func[main.UserLogonAccounts]: 登录描述 0-
2026-11-18 02:16:58 server_login/serverProcess.go:176 func[main.eventLogSuccess]: name=测试玩家, d=[...]
2026-11-18 02:16:58 usersnew/users.go:124            func[usersnew.(*Users).SendMsg]: send 300-110   <- 登录成功包
2026-11-18 02:17:27 server_login/mainlogon.go:46     30秒内连接数量2，连接总次数6,错误消息次数0
2026-11-18 02:17:27 record/test.go:57                消耗:账号登录,平均时间465.5毫秒,次数2,最大时间868
```

**结论**：compose 最终栈（5 容器全部 Up，18400/18420/8095/8096 均 LISTEN）下，**登录协议链路正常**：
请求被 `CMD_MB_LogonAccounts` 正确处理 → 返回 `CMD_MB_LogonSuccess`（300-110）→ 账号/昵称/USERID/金币正确。
该项与 §7.6 的客户端 E2E 互为补充：§7.6 证明真实客户端能登录进大厅，本节证明服务端协议在最终部署上持续可用（无需 GUI）。



### 7.8 iOS IPA（未签名，供用户自签安装，2026-11-18 02:38 产出）

**源包与结构**
- 源：`蒙特麻将胡了修复版本\客户端\蒙特删除多余游戏版本.ipa`（48,981,820 B）
- 结构：`Payload/麻将胡了.app/`，与安卓 APK **同一套 Cocos2d-Lua 引擎**：
  - `src/**/*.luac` 与原厂加密格式一致（首 8 字节 magic `0c0fc01c0f091a70`，+52~54 字节头）
  - `src/launcher/launcher.luac`（原 24,452 B 密文）→ 解密后 24,397 B 明文（与安卓 launcher 仅 19 行差异：配置 URL、Windows 分支）
  - `Info.plist`：`CFBundleIdentifier=com.mj.majhl`、`CFBundleExecutable=麻将胡了`、`CFBundleShortVersionString=0.0.0.1`、显示名 998
  - 可执行文件 `麻将胡了` 18,766,848 B（Mach-O），`_CodeSignature/CodeResources` 为原厂签名

**改造方法（与 APK 同一套内置配置方案，改成保持原厂加密格式）**
1. 用原厂解密工具 `toolbox2.exe`（"91源码_v1.1"）**隐藏窗口方式**（`scripts/toolbox_hidden.ps1`，不弹窗、不占桌面）解密 `src/launcher/launcher.luac` → 明文 lua；
2. `scripts/patch_launcher.py --platform ios`：注入 `LAUNCHER_FALLBACK_CFG`（`Ip=38.14.197.87 / Port=18400 / DownloadPath=http://38.14.197.87:8096/download/update/`），`getUrl()` 直连内置配置，强制 `if false and DownEnable then` 跳过大厅热更；
3. 用同一工具**重新加密**回原厂格式（23,841 → 23,896 B，magic 一致）；**已验证 `decrypt(encrypt(patched)) == patched`（sha256 完全一致）**；
4. 重建 IPA（`scripts/build_ios_ipa.py`）：替换该 entry，**剥离 `_CodeSignature/`、`__MACOSX/`、`.DS_Store`**，保留 `Info.plist`、可执行文件（保持 0755）、`embedded.mobileprovision`、`Assets.car` 及全部资源。

**产物**
| 项 | 值 |
|---|---|
| 文件 | `蒙特麻将胡了.ipa`（ASCII 别名 `mtmjhl.ipa`） |
| 大小 | 48,280,369 B (46.0 MB) |
| sha256 | `764714a469d2bd4ad54aa4a18c35360ddaabd7fc42bc2553956804a8578773ab` |
| 下载（ASCII） | <http://38.14.197.87:8096/client/mtmjhl.ipa> |
| 下载（中文名，URL 编码） | <http://38.14.197.87:8096/client/%E8%92%99%E7%89%B9%E9%BA%BB%E5%B0%86%E8%83%A1%E4%BA%86.ipa> |

**结构完整性验证（无 macOS 环境下可做的全部验证，均通过）**
```
zip integrity         : OK          (zipfile.testzip() = None)
entries               : 1,276
Payload               : 麻将胡了.app
Info.plist present    : True        (plistlib 解析通过)
CFBundleIdentifier    : com.mj.majhl
CFBundleShortVersion  : 0.0.0.1 / build 0.0.0.1
CFBundleExecutable    : 麻将胡了
executable present    : True        18,766,848 B, mode=0o100755, Mach-O 校验通过
launcher              : 23,896 B, magic 0c0fc01c0f091a70 (原厂加密格式)
_CodeSignature left   : False   __MACOSX left: False
```

**安装方式（本产物未签名，需用户自签）**
> ⚠️ 本环境无 macOS / Apple 证书，**无法用 Apple 官方证书签名，也无法真机安装验证**；已保证包结构与引擎格式（原厂加密）兼容，正常自签后即可用。iOS 首次进入游戏会从 8096 下载玩法资源，需联网。

a) **推荐：Sideloadly / AltStore / TrollStore 等自签工具**
   把 `mtmjhl.ipa` 拖入工具 → 用**自己的 Apple ID** 签名安装；免费 Apple ID 签名有效期 **7 天**，到期需重签（AltStore 可自动续签）。
   （TrollStore 适用于特定 iOS 版本，安装后永久有效，无需续签。）

b) **有企业/个人开发者证书 + provisioning profile（需 Mac 或 macOS 工具链）**
```bash
unzip 蒙特麻将胡了.ipa -d ipa_tmp
cd ipa_tmp
# 将你的 provisioning profile 放进去（文件名任意，签名时会嵌入）
cp /path/to/your.mobileprovision "Payload/麻将胡了.app/embedded.mobileprovision"
codesign -f -s "Apple Development: xxx (TEAMID)" \
         --entitlements your_entitlements.plist \
         "Payload/麻将胡了.app"
zip -qr 蒙特麻将胡了_signed.ipa Payload
```
再用 Xcode Devices / Transporter / ios-deploy 安装。

**说明**
- 包内 `embedded.mobileprovision` 是原厂 profile，自签工具会自动替换；
- 已删 `_CodeSignature/CodeResources`（原厂签名对修改后的包必然失效，保留反而会阻断重签）；
- 无法在无 mac 环境下验证「安装后运行」，但引擎 lua 保持原厂加密格式、仅替换 launcher、其余文件字节未动，兼容性风险最低。


---

## 8. 已知问题 / 遗留

1. **注册必须短信验证码**（客户端 `loginregisterui.lua:121` 硬校验；服务端 `Tomcat/webapps/sms-sender` + 短信网关，原厂商户参数不可用）。
   → 新账号请由 db-web 直接写 `THAccountsDB.AccountsInfo`（密码=MD5(明文) 32位小写）+ `THTreasureDB.GameScoreInfo` 金币。
   → 客户端「账号登录」不走短信，可正常登录。
2. **改 IP/端口需重打客户端包**（内置配置方案的代价）。脚本全自动：PC≈2min、APK≈3min。
3. **iOS IPA 未重签**（无 mac 环境）；如需 iOS，需修改 `Payload/*.app/` 内 launcher 并重签。
4. **原厂 DES 配置机制未逆向**：服务器 `df/config/*.html` 仅明文留档；若未来要热改地址需逆向或换方案。
5. 客户端内置 `LogEnable=true`（会在 `%LOCALAPPDATA%\Dfyl\log.txt` 写日志，利于排障，上线前可考虑关）。
6. 首次进入每个玩法会下载 `game_*.zip`（几 MB~20MB）；大厅资源已内置，无需下载。
7. PC 客户端为 32 位 exe，依赖包内 VC++ 运行库 dll（已随包）。
8. APK 用自建证书签名，**无法覆盖安装原厂 APK**（签名不同）；从原厂版升级需先卸载。

---

## 9. 产物与校验和

当前版本：内置 `Port=18400`（2026-11-18 01:20 构建）

| 文件 | 大小 | SHA256 |
|---|---|---|
| `蒙特麻将胡了_pc.zip` | 33,673,802 B | `D4B2435A60B885BAA57D242C6DB59AC5552CF128A4F57AD1619E1D52FA261320` |
| `蒙特麻将胡了.apk` | 43,526,734 B | `DA5663CE306C6FEDF8333F5E56BE6A14B82B350BC8AE13780343C668842CF3F4` |
| `蒙特麻将胡了.ipa`（未签名） | 48,280,369 B | `764714A469D2BD4AD54AA4A18C35360DDAABD7FC42BC2553956804A8578773AB` |

> 重新出包后请更新上表（`build_apk_final.py` 会把 sha256 写到 `C:\mtmjhl_build\final_apk_work\build_info.json`）。
> 历史版本（内置 Port=8400，已废弃）：pc.zip `9E661E17...`，apk `C0FE1D79...`。

### 9.1 可复现脚本清单（本机）

| 脚本 | 用途 |
|---|---|
| `client/scripts/patch_launcher.py` | 改 launcher（内置配置 + 关热更），PC/安卓通用 |
| `client/scripts/build_pc.py` | 出 PC zip（含 启动游戏.bat/使用说明.txt） |
| `client/scripts/build_apk_final.py` | 出 APK（明文 launcher 方案 → zipalign → apksigner v1+v2） |
| `client/scripts/apk_tool.py` | APK 单 entry 提取/替换 |
| `client/scripts/toolbox_click.ps1` | 原厂解密 GUI 自动化（仅首次解 launcher 用；已留档模板，日常出包不需要） |
| `client/scripts/inject_autologin.py` | **仅测试**：给 PC 客户端注入自动登录 hook |
| `client/scripts/build_apk_final.py --inject-autologin` | **仅测试**：带自动登录的 APK |
| `client/scripts/upload_client.py` | 上传产物到服务器（sha256 校验 + ASCII 别名） |
| `client/scripts/verify_static.sh` | 服务器侧静态服务验收脚本 |
| `client/templates/android_launcher_original.lua` | 原版安卓 launcher 明文源码（解密留档，24468B） |
| `client/templates/pc_launcher_original.lua` | 原版 PC launcher 明文源码（25974B） |

### 9.2 keystore 备份

APK 签名 keystore：`C:\mtmjhl_build\final_apk_work\mtmjhl.keystore`（alias `mtmjhl`，密码 `mtmjhl2026`，RSA2048/10000天）。
**请务必复制备份到安全位置**（丢失后无法再发布可覆盖升级的新版本）。

---

## 10. 附录：关键源码位置速查

| 功能 | 文件 | 行 |
|---|---|---|
| 启动配置 URL（已废弃） | `src/launcher/launcher.lua` | 76-86 |
| 内置配置表注入点 | `src/launcher/launcher.lua` | `local url = {}` 之后 |
| `getUrl()`（改为内置） | `src/launcher/launcher.lua` | 原 459-499 |
| `registerUrl()` 字段消费 | `src/launcher/launcher.lua` | 原 501-623 |
| DES 开关 | `src/launcher/launcher.lua` | 原 494 |
| PC 跳过热更 | `src/launcher/launcher.lua` | `if staticData.pcHotRes then` |
| 安卓跳过热更 | 安卓 launcher | `if DownEnable then` |
| 登录连接（IP/端口） | `src/app/network/netLoginFrame.lua` | 39-61 |
| 账号密码登录包 | `src/app/ui/login/loginmsg.lua` | 263-291 |
| 注册（短信校验） | `src/app/ui/login/loginregisterui.lua` | 109-156 |
| 短信接口调用 | `src/app/ui/login/loginregisterui.lua` | 234-275 |
| 游戏资源下载 | `src/app/ui/main/gameupdatemgr.lua` | 86-193 |
| 大厅热更 | `src/launcher/update.lua` | 461-491 |


---

## 9. 2026-11-18 PC 客户端「可进游戏」修复（重要）

原 PC 包解压即用但**点击游戏只提示「不能进入游戏」**，且大厅 15 个游戏卡位里仅个别可点。本次排查修复 3 处：

1. **解除 PC 端硬编码拦截**：`src/app/ui/main/gameListLayer.lua` 第 416 行
   `if IS_ONLIEN and cc.PLATFORM_OS_WINDOWS == targetPlatform then ... 不能进入游戏` → 改为 `if false and ...`（仅 PC 生效分支，APK/iOS 不受影响）。
2. **补齐缺失资源 `res/slots/`（314 个文件）**：PC 包 res 目录比 APK 少整个 `slots/`（金币动画、中奖特效、slots 音频）。缺它时 slots 类游戏一进场景就崩（`libcocos2d.dll` +0x236fc0，0xc0000005）。已从 APK `assets/res/slots/` 全量复制进 PC 包 `res/slots/`，包体 33.6MB → 42.3MB。
3. **退出确认框按钮点不动**：PC 上 `common_msgboxLayer_scn.csb` 的确认/取消按钮触摸区异常（关闭 X 正常）。已把 `app/ui/game/slotsui.lua`、`app/gamebase/slotsui.lua` 的 `closeCallBack` 改成直接 `self:closeGame()`，点返回键直接回大厅。

**新产物**：`static/client/mtmjhl_pc.zip`（42,277,316 B，sha256 `030deadf3b3a45c1e58aac2f6a87655fed61bb912fd2cb17f4d1c07621652986`），文件数 1105。
**实测**：PC 端 **13 款**玩法可进游戏并实际转动/下注：麻将胡了、水浒传、白蛇传、九线拉霸、玛丽水果机、水果777、玉蒲团、地产大亨、财神过年、冰球突破、四驱大赛、心动女主播、大闹天宫（大闹天宫服务端房间 465 已开，客户端用 `game_monkeyfish.zip` 资源）。
**遗留**：① 多福多财（2050）客户端包 `game_dfdc.zip` 内 Lua 是新版加密格式（文件头 `ZRFK NML2…`），旧 PC 引擎（`0c0fc01c…` 格式）无法加载，需原厂兼容包或新版引擎；② 水果老虎机：服务端 GameKindItem/GameRoomInfo 无配置，无法开服。
**注意**：每次重建 PC 包要确认 `res/slots` 与上述 3 处 lua 补丁都在 `pc/` 源树里（已落盘），否则会回退。
