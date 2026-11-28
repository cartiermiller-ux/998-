#!/bin/bash
# find which DLL contains CLSID {6C736DB1-BD94-11D0-8A23-00AA00B58E10} bytes
PAT='\xb1\x6d\x73\x6c\x94\xbd\xd0\x11\x8a\x23\x00\xaa\x00\xb5\x8e\x10'
echo "=== search in prefix32 system32 ==="
for f in /opt/servers/wineprefix32/drive_c/windows/system32/*.dll; do
  if LC_ALL=C grep -qaP "$PAT" "$f" 2>/dev/null; then echo "FOUND: $f"; fi
done
echo "=== search in Program Files OLE DB ==="
for f in "/opt/servers/wineprefix32/drive_c/Program Files/Common Files/System/OLE DB/"*.dll \
         "/opt/servers/wineprefix32/drive_c/Program Files/Common Files/System/ADO/"*.dll; do
  if LC_ALL=C grep -qaP "$PAT" "$f" 2>/dev/null; then echo "FOUND: $f"; fi
done
echo "=== search in hp/Unicode DLLs ==="
for f in /www/docker/mtmjhl/servers/hp/Unicode/*.dll /www/docker/mtmjhl/servers/hp/Unicode/*.exe; do
  if LC_ALL=C grep -qaP "$PAT" "$f" 2>/dev/null; then echo "FOUND: $f"; fi
done
echo "=== search wine builtin dlls ==="
for f in /opt/wine-stable/lib/wine/i386-windows/*.dll; do
  if LC_ALL=C grep -qaP "$PAT" "$f" 2>/dev/null; then echo "FOUND: $f"; fi
done
echo "=== DONE ==="
