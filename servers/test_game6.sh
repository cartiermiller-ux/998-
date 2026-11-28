#!/bin/bash
set -u
export DISPLAY=:99
export WINEPREFIX=/opt/wineprefix
export WINEDLLOVERRIDES="mscoree,mshtml=;msado15,oledb32,oledb32r,msdaps,msdatl3,msdaosp,sqloledb,msdart,dbnetlib=n"
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/tmp/xvfb.log 2>&1 & sleep 1; fi
echo "=== files ==="
ls -la "/opt/wineprefix/drive_c/Program Files (x86)/Common Files/System/OLE DB/oledb32.dll" \
       "/opt/wineprefix/drive_c/Program Files (x86)/Common Files/System/OLE DB/sqloledb.dll" \
       "/opt/wineprefix/drive_c/Program Files (x86)/Common Files/System/ADO/msado15.dll" 2>&1
echo "=== regsvr32 oledb32 with +loaddll,+module (FULL err/module lines) ==="
cd /tmp
WINEDEBUG=+loaddll,+module wine 'C:\windows\syswow64\regsvr32.exe' /s 'C:\Program Files (x86)\Common Files\System\OLE DB\oledb32.dll' >/tmp/l3.log 2>&1
echo "rc=$? lines=$(wc -l < /tmp/l3.log)"
grep -aE "err:module|err:ole|not found|No implementation|Failed|failed" /tmp/l3.log | head -20
echo "=== tail l3 ==="
tail -12 /tmp/l3.log
echo
echo "=== retry regsvr32 sqloledb ==="
WINEDEBUG=err+fixme wine 'C:\windows\syswow64\regsvr32.exe' /s 'C:\Program Files (x86)\Common Files\System\OLE DB\sqloledb.dll' 2>&1 | tail -3
echo "=== registry (32-bit reg.exe queries) ==="
wine 'C:\windows\syswow64\reg.exe' query 'HKCR\SQLOLEDB.1' 2>&1 | head -6
wine 'C:\windows\syswow64\reg.exe' query 'HKLM\Software\Classes\Wow6432Node\SQLOLEDB.1' 2>&1 | head -6
wine 'C:\windows\syswow64\reg.exe' query 'HKCR\CLSID\{0C7FF16C-38E3-11cf-97B2-0080C83D91C1}\InprocServer32' 2>&1 | head -6
echo "=== grep reg files for SQLOLEDB ==="
grep -ac "SQLOLEDB" /opt/wineprefix/system.reg /opt/wineprefix/user.reg 2>/dev/null
grep -a -A3 "SQLOLEDB" /opt/wineprefix/system.reg | head -30
wineserver -k 2>/dev/null
echo "=== DONE $(date +%T) ==="
