#!/bin/bash
# mtmjhl-servers container entrypoint / supervisor (dual wine prefix)
#   win64 prefix (/opt/wineprefix)      -> Go x64 services: centre/login/hall
#   win32 prefix (/opt/wineprefix32)    -> GameServer.exe (x86 MFC140 + MDAC28 ADO + native Win11 ODBC stack)
# Env:
#   SERVICES        subset of "centre login hall hall2" (default three)
#   GAME_SERVER_IDS space separated ServerIDs (default empty)
#   RESTART         1=auto restart (default 1), 0=exit on crash
#   LOG_DIR         default /var/log/mtmjhl (bind mount ./log/servers)
#   HP_DIR          default /opt/hp
#   WINEPREFIX      win64 prefix, default /opt/wineprefix
#   WINEPREFIX32    win32 prefix for GameServer, default /opt/wineprefix32
#   WIN32DLL_DIR    native Win11 x86 DLL set for GameServer, default /opt/win32dll
set -u

export WINEPREFIX=${WINEPREFIX:-/opt/wineprefix}
export WINEPREFIX32=${WINEPREFIX32:-/opt/wineprefix32}
export WIN32DLL_DIR=${WIN32DLL_DIR:-/opt/win32dll}
export WINEDEBUG=${WINEDEBUG:--all}
export DISPLAY=:99
export WINEDLLOVERRIDES=${WINEDLLOVERRIDES:-"mscoree,mshtml=;msado15,oledb32,oledb32r,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n"}
# DLL overrides for GameServer process: native Win11 ODBC drivers + native crypto/schannel + native MDAC ADO stack
export GS_DLLOVERRIDES=${GS_DLLOVERRIDES:-"mscoree,mshtml=;odbc32=n,odbcint=n,sqlsrv32=n,dbnetlib=n,schannel=n;msado15=n,oledb32=n,oledb32r=n,msdaps=n,msdatl3=n,msdaosp=n,sqloledb=n,msdasql=n,msdart=n"}
LOG_DIR=${LOG_DIR:-/var/log/mtmjhl}
HP_DIR=${HP_DIR:-/opt/hp}
RESTART=${RESTART:-1}
SERVICES=${SERVICES:-"centre login hall"}
GAME_SERVER_IDS=${GAME_SERVER_IDS:-""}
# ODBC DSN (patched KernelEngine.dll connects with "DSN=MTMJHL")
DSN_NAME=${DSN_NAME:-MTMJHL}
DB_SERVER=${DB_SERVER:-172.29.0.10,1433}
DB_DEFAULT_NAME=${DB_DEFAULT_NAME:-THTreasureDB}
DB_USER=${DB_USER:-sa}
DB_PASS=${DB_PASS:-MtRoot2026Xz9!}

# debug escape hatch
if [ "$#" -gt 0 ]; then exec "$@"; fi

mkdir -p "$LOG_DIR"
echo "[entrypoint] $(date -Is) SERVICES='$SERVICES' GAME_SERVER_IDS='$GAME_SERVER_IDS'"
echo "[entrypoint] WINEDLLOVERRIDES=$WINEDLLOVERRIDES"
echo "[entrypoint] GS_DLLOVERRIDES=$GS_DLLOVERRIDES"

rm -f /tmp/.X99-lock /tmp/.X11-unix/X99 2>/dev/null || true
Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >>"$LOG_DIR/xvfb.log" 2>&1 &
sleep 1
echo "[entrypoint] wine version: $(wine --version 2>&1)"

# --- wine prefixes (normally bind-mounted pre-initialized) ---
# wine requires WINEARCH to match an existing prefix, so set it explicitly per prefix
if [ ! -f "$WINEPREFIX/system.reg" ]; then
    echo "[entrypoint] $(date -Is) initializing win64 prefix $WINEPREFIX"
    WINEARCH=win64 WINEPREFIX="$WINEPREFIX" timeout 300 wineboot -u >>"$LOG_DIR/wineboot.log" 2>&1 || echo "[entrypoint] WARN wineboot win64 failed"
    WINEARCH=win64 WINEPREFIX="$WINEPREFIX" wineserver -k 2>/dev/null || true
fi
if [ ! -f "$WINEPREFIX32/system.reg" ]; then
    echo "[entrypoint] $(date -Is) initializing win32 prefix $WINEPREFIX32 (needs MDAC28; see servers/README-wine.md)"
    WINEARCH=win32 WINEPREFIX="$WINEPREFIX32" timeout 300 wineboot -u >>"$LOG_DIR/wineboot.log" 2>&1 || echo "[entrypoint] WARN wineboot win32 failed"
    WINEARCH=win32 WINEPREFIX="$WINEPREFIX32" wineserver -k 2>/dev/null || true
fi

# --- prepare win32 prefix for GameServer: native ODBC/crypto DLLs + ODBC DSN ---
prepare_gameserver_env() {
    local pfx="$WINEPREFIX32" sys="$WINEPREFIX32/drive_c/windows/system32"
    # 1) crash-dump directories left under hp/Unicode that shadow real system DLLs
    for junk in schannel.dll ole32.dll rpcrt4.dll; do
        if [ -d "$HP_DIR/Unicode/$junk" ]; then
            mkdir -p /tmp/hp_junk_backup
            mv -f "$HP_DIR/Unicode/$junk" "/tmp/hp_junk_backup/$junk.dir" 2>/dev/null && \
                echo "[entrypoint] moved shadowing directory hp/Unicode/$junk -> hp_junk_backup/"
        fi
    done
    # 2) copy native Win11 x86 ODBC + crypto DLLs into the win32 prefix
    if [ -d "$WIN32DLL_DIR" ]; then
        mkdir -p "$sys"
        for f in odbc32 odbcint sqlsrv32 dbnetlib crypt32 bcrypt ncrypt secur32 sspicli schannel; do
            [ -f "$WIN32DLL_DIR/$f.dll" ] && cp -f "$WIN32DLL_DIR/$f.dll" "$sys/$f.dll"
        done
        echo "[entrypoint] native ODBC/crypto DLLs installed into $sys"
    else
        echo "[entrypoint] WARN $WIN32DLL_DIR not found; GameServer ODBC stack may be incomplete"
    fi
    # 3) ODBC driver + DSN registry (idempotent)
    local R=(wine reg add)
    local env_pfx=(env WINEARCH=win32 WINEPREFIX="$pfx" WINEDLLOVERRIDES="mscoree,mshtml=")
    "${env_pfx[@]}" "${R[@]}" 'HKLM\Software\ODBC\ODBCINST.INI\ODBC Drivers' /v 'SQL Server' /d 'Installed' /f >/dev/null 2>&1
    "${env_pfx[@]}" "${R[@]}" 'HKLM\Software\ODBC\ODBCINST.INI\SQL Server' /v Driver /d 'C:\windows\system32\sqlsrv32.dll' /f >/dev/null 2>&1
    "${env_pfx[@]}" "${R[@]}" 'HKLM\Software\ODBC\ODBCINST.INI\SQL Server' /v Setup /d 'C:\windows\system32\sqlsrv32.dll' /f >/dev/null 2>&1
    "${env_pfx[@]}" "${R[@]}" 'HKLM\Software\ODBC\ODBCINST.INI\SQL Server' /v UsageCount /t REG_DWORD /d 1 /f >/dev/null 2>&1
    "${env_pfx[@]}" "${R[@]}" 'HKLM\Software\ODBC\ODBC.INI\ODBC Data Sources' /v "$DSN_NAME" /d 'SQL Server' /f >/dev/null 2>&1
    "${env_pfx[@]}" "${R[@]}" "HKLM\\Software\\ODBC\\ODBC.INI\\$DSN_NAME" /v Driver /d 'C:\windows\system32\sqlsrv32.dll' /f >/dev/null 2>&1
    "${env_pfx[@]}" "${R[@]}" "HKLM\\Software\\ODBC\\ODBC.INI\\$DSN_NAME" /v Server /d "$DB_SERVER" /f >/dev/null 2>&1
    "${env_pfx[@]}" "${R[@]}" "HKLM\\Software\\ODBC\\ODBC.INI\\$DSN_NAME" /v Database /d "$DB_DEFAULT_NAME" /f >/dev/null 2>&1
    "${env_pfx[@]}" "${R[@]}" "HKLM\\Software\\ODBC\\ODBC.INI\\$DSN_NAME" /v UID /d "$DB_USER" /f >/dev/null 2>&1
    "${env_pfx[@]}" "${R[@]}" "HKLM\\Software\\ODBC\\ODBC.INI\\$DSN_NAME" /v PWD /d "$DB_PASS" /f >/dev/null 2>&1
    echo "[entrypoint] ODBC DSN '$DSN_NAME' -> $DB_SERVER configured"
}

PIDS=""
cleanup() {
    echo "[entrypoint] $(date -Is) shutting down"
    for p in $PIDS; do kill "$p" 2>/dev/null; done
    sleep 1
    WINEARCH=win64 WINEPREFIX="$WINEPREFIX" wineserver -k 2>/dev/null || true
    WINEARCH=win32 WINEPREFIX="$WINEPREFIX32" wineserver -k 2>/dev/null || true
    exit 0
}
trap cleanup SIGTERM SIGINT

supervise() {
    # supervise <name> <winearch> <prefix> <workdir> <exe> [args...]
    local name=$1 warch=$2 pfx=$3 dir=$4; shift 4
    local delay=3
    while true; do
        (
            export WINEARCH="$warch" WINEPREFIX="$pfx"
            cd "$dir" || exit 99
            exec wine "$@"
        ) >>"$LOG_DIR/$name.log" 2>&1
        local rc=$?
        echo "[supervisor] $(date -Is) $name exited rc=$rc" >>"$LOG_DIR/$name.log"
        [ "$RESTART" != "1" ] && exit "$rc"
        sleep "$delay"
        if [ "$delay" -lt 60 ]; then delay=$(( delay * 2 )); fi
    done
}

supervise_gs() {
    # GameServer needs the native ODBC/crypto overrides; keep it separate from Go services
    local name=$1 id=$2
    local delay=3
    while true; do
        (
            export WINEARCH=win32 WINEPREFIX="$WINEPREFIX32"
            export WINEDLLOVERRIDES="$GS_DLLOVERRIDES"
            cd "$HP_DIR/Unicode" || exit 99
            exec wine GameServer.exe "/ServerID:$id"
        ) >>"$LOG_DIR/$name.log" 2>&1
        local rc=$?
        echo "[supervisor] $(date -Is) $name exited rc=$rc" >>"$LOG_DIR/$name.log"
        [ "$RESTART" != "1" ] && exit "$rc"
        sleep "$delay"
        if [ "$delay" -lt 60 ]; then delay=$(( delay * 2 )); fi
    done
}

for s in $SERVICES; do
    case "$s" in
        centre) supervise server_centre win64 "$WINEPREFIX"   "$HP_DIR/login" server_centre.exe & PIDS="$PIDS $!" ;;
        login)  supervise server_login  win64 "$WINEPREFIX"   "$HP_DIR/login" server_login.exe  & PIDS="$PIDS $!" ;;
        hall)   supervise server_hall   win64 "$WINEPREFIX"   "$HP_DIR/login" server_hall.exe -1 & PIDS="$PIDS $!" ;;
        hall2)  supervise server_hall2  win64 "$WINEPREFIX"   "$HP_DIR/login" server_hall.exe -2 & PIDS="$PIDS $!" ;;
        *) echo "[entrypoint] unknown service '$s'";;
    esac
    sleep 2
done

if [ -n "$GAME_SERVER_IDS" ]; then
    prepare_gameserver_env
    # give centre/login a moment to be ready
    sleep 3
    for id in $GAME_SERVER_IDS; do
        supervise_gs "gameserver_$id" "$id" & PIDS="$PIDS $!"
        sleep 3
    done
fi

echo "[entrypoint] all requested services launched (pids:$PIDS); waiting"
wait
