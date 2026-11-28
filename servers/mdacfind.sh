#!/bin/bash
# Download MDAC 2.8 redist and find which component registers {6C736DB1-BD94-11D0-8A23-00AA00B58E10}
set -u
export DISPLAY=:99
export WINEARCH=win32
export WINEPREFIX=/opt/servers/wineprefix32
export WINEDLLOVERRIDES="mscoree,mshtml="
export WINEDEBUG=${WINEDEBUG:--all}
mkdir -p /tmp/mdac28 /tmp/mdacx
echo "=== download MDAC 2.8 (download-only) $(date +%T) ==="
timeout 300 winetricks --download-only mdac28 > /tmp/dl.log 2>&1
echo "dl rc=$?"
ls -la /root/.cache/winetricks/mdac28/ 2>/dev/null
MDAC=/root/.cache/winetricks/mdac28/MDAC_TYP.EXE
echo "=== extract with cabextract ==="
cd /tmp/mdacx
cabextract -q -d /tmp/mdacx "$MDAC" 2>&1 | tail -5
ls -la /tmp/mdacx | head -20
echo "=== also try extracting inner cabs ==="
for f in /tmp/mdacx/*.cab /tmp/mdacx/*.CAB; do
  [ -f "$f" ] || continue
  d="/tmp/mdacx/$(basename "$f").d"
  mkdir -p "$d"
  cabextract -q -d "$d" "$f" 2>/dev/null && echo "extracted $f -> $d ($(ls "$d" | wc -l) files)"
done
echo
echo "=== search GUID text in extracted files ==="
LC_ALL=C grep -rlai "6c736db1" /tmp/mdacx 2>/dev/null | head -20
echo "=== search GUID binary ==="
PAT=$(printf '\xb1\x6d\x73\x6c\x94\xbd\xd0\x11\x8a\x23\x00\xaa\x00\xb5\x8e\x10')
for f in $(find /tmp/mdacx -type f); do
  if LC_ALL=C grep -qaP '\xb1\x6d\x73\x6c\x94\xbd\xd0\x11\x8a\x23\x00\xaa\x00\xb5\x8e\x10' "$f" 2>/dev/null; then echo "BINGUID: $f"; fi
done
echo "=== which files mention SQLOLEDB/MSDASQL ==="
LC_ALL=C grep -rlai "SQLOLEDB" /tmp/mdacx 2>/dev/null | head -10
echo "=== MDACFIND_DONE $(date +%T) ==="
