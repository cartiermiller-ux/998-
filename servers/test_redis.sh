#!/bin/bash
set -u
export DISPLAY=:99
export WINEARCH=win32 WINEPREFIX=/opt/wineprefix32
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/dev/null 2>&1 & sleep 1; fi
if ! command -v i686-w64-mingw32-gcc >/dev/null 2>&1; then
  DEBIAN_FRONTEND=noninteractive apt-get update -qq >/dev/null 2>&1
  DEBIAN_FRONTEND=noninteractive apt-get install -y -qq gcc-mingw-w64-i686 >/dev/null 2>&1
fi
cd /opt/servers
i686-w64-mingw32-gcc -O1 -o test_redis.exe test_redis.c -lws2_32 2>&1 | head -5
ls -l test_redis.exe || exit 1
export WINEDLLOVERRIDES="mscoree,mshtml=;"
wineserver -k 2>/dev/null; sleep 1
echo "=== run test_redis (win32 prefix) ==="
WINEDEBUG=-all timeout 40 wine test_redis.exe 2>&1 | head -20
echo "=== also test INI from Unicode dir cwd ==="
cd /opt/hp/Unicode
WINEDEBUG=-all timeout 40 wine /opt/servers/test_redis.exe 2>&1 | head -20
wineserver -k 2>/dev/null
