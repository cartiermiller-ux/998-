export DISPLAY=:99
export WINEARCH=win32
export WINEPREFIX=/opt/wineprefix32
if ! xdpyinfo -display :99 >/dev/null 2>&1; then Xvfb :99 -screen 0 1024x768x24 -nolisten tcp >/dev/null 2>&1 & sleep 1; fi
cd /opt/servers
echo "--- wine version: $(wine --version 2>&1)"
echo "--- run tester plain ---"
timeout 40 wine test_odbc.exe 2>&1 | head -60
echo "rc=$?"
wineserver -k 2>/dev/null
