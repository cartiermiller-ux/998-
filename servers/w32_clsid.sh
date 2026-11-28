#!/bin/bash
set -u
export WINEARCH=win32
export WINEPREFIX=/opt/servers/wineprefix32
export DISPLAY=:99
export WINEDLLOVERRIDES="mscoree,mshtml="
export WINEDEBUG=${WINEDEBUG:--all}
P32=$WINEPREFIX
REG='C:\windows\system32\reg.exe'
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/tmp/xvfb.log 2>&1 & sleep 1; fi
echo "=== MSDASQL / ADO class keys ==="
for k in 'HKCR\MSDASQL.1\CLSID' 'HKCR\MSDASQL\CLSID' 'HKCR\CLSID\{C8B522CB-5CF3-11CE-ADE5-00AA0044773D}\InprocServer32' 'HKCR\CLSID\{2206CDB0-19C1-11D1-89E0-00C04FD7A829}\InprocServer32' 'HKCR\ADODB.Connection\CLSID' 'HKCR\CLSID\{00000514-0000-0010-8000-00AA006D2EA4}\InprocServer32'; do
  echo "--- $k"; wine "$REG" query "$k" 2>&1 | head -6
done
echo
echo "=== binary grep for GUID {6C736DB1-BD94-11D0-8A23-00AA00B58E10} in prefix ==="
python3 - <<'EOF' 2>/dev/null || echo "no python3"
import os,glob
base="/opt/servers/wineprefix32/drive_c"
pat=bytes.fromhex("b16d736c94bdd0118a2300aa00b58e10")
hits=[]
for root,dirs,files in os.walk(base):
    for f in files:
        p=os.path.join(root,f)
        try:
            d=open(p,'rb').read()
        except: continue
        if pat in d: hits.append(p)
print("binary hits:", hits[:20])
EOF
echo
echo "=== grep text GUID in registry files ==="
grep -aiE "6C736DB1|MSDASQL" "$P32"/system.reg "$P32"/user.reg 2>/dev/null | head -20
echo "=== which dll provides MSDASQL? query CLSID->dll ==="
wine "$REG" query 'HKCR\CLSID\{C8B522CB-5CF3-11CE-ADE5-00AA0044773D}' /s 2>&1 | head -20
wineserver -k 2>/dev/null
echo "=== DONE $(date +%T) ==="
