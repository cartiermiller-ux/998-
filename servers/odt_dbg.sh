export DISPLAY=:99
export WINEPREFIX=/opt/wineprefix32
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/dev/null 2>&1 & sleep 1; fi
cd /opt/servers
echo "--- wine version: $(wine --version 2>&1)"
echo "--- run tester plain ---"
timeout 30 wine test_odbc.exe 2>&1 | head -40
echo "--- run tester +loaddll (only odbc/module lines) ---"
WINEDLLOVERRIDES="odbc32=b" WINEDEBUG=+loaddll,+module timeout 30 wine test_odbc.exe > /tmp/odt_full.log 2>&1
echo "rc=$?"
grep -aiE "odbc|err:module|not found" /tmp/odt_full.log | head -30
echo "--- try cmd dir system32 odbc ---"
WINEDEBUG=-all timeout 20 wine cmd /c "dir C:\\windows\\system32\\odbc32.dll" 2>&1 | head -10
echo "--- try a tiny LoadLibrary test via rundll32? list builtin dir from wine ---"
WINEDEBUG=-all timeout 20 wine cmd /c "dir C:\\windows\\system32\\" 2>&1 | head -5
wineserver -k 2>/dev/null
