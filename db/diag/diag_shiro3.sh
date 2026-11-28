#!/bin/bash
# 探针3：完整异常栈 + 分步调用
set -u
W=/www/docker/mtmjhl/web/webapp
BASE=http://127.0.0.1:8095
CJ=/tmp/jeesite_cookies.txt
PROBE=$W/_p3.jsp
CAPJSP=$W/_captcha_probe.jsp
cat > "$CAPJSP" <<'JSPEOF'
<%@ page contentType="text/plain;charset=UTF-8" %><% Object c = session.getAttribute("validateCode"); out.print(c == null ? "NULL" : c.toString()); %>
JSPEOF
cat > "$PROBE" <<'JSPEOF'
<%@ page import="org.apache.shiro.SecurityUtils,com.thinkgem.jeesite.modules.sys.utils.UserUtils,java.io.*" contentType="text/plain;charset=UTF-8" %>
<%
try {
  out.println("step1 getCache=" + UserUtils.getCache("menuList"));
  out.println("step2 getSession=" + UserUtils.getSession());
  out.println("step3 principal=" + UserUtils.getPrincipal());
  out.println("step4 getUser=" + UserUtils.getUser().getId());
  out.println("step5 getPrincipal again=" + UserUtils.getPrincipal());
  try {
    out.println("step6 menuList=" + UserUtils.getMenuList());
  } catch (Throwable t) {
    StringWriter sw = new StringWriter(); t.printStackTrace(new PrintWriter(sw)); out.println("menuList STACK:\n" + sw);
  }
} catch (Throwable t) {
  StringWriter sw = new StringWriter(); t.printStackTrace(new PrintWriter(sw)); out.println("STACK:\n" + sw);
}
%>
JSPEOF
chmod 644 "$CAPJSP" "$PROBE"
cleanup() { rm -f "$PROBE" "$CAPJSP"; echo "[cleanup]"; }
trap cleanup EXIT
rm -f "$CJ"
curl -s -c "$CJ" -o /dev/null "$BASE/a/login"
curl -s -b "$CJ" -c "$CJ" -o /dev/null "$BASE/servlet/validateCodeServlet"
CAPTCHA=$(curl -s -b "$CJ" -c "$CJ" "$BASE/_captcha_probe.jsp" | tr -d ' \r\n\t')
echo "captcha=$CAPTCHA"
curl -s -i -b "$CJ" -c "$CJ" --data-urlencode "username=thinkge" --data-urlencode "password=Admin123456" --data-urlencode "validateCode=$CAPTCHA" --data-urlencode "mobileLogin=false" "$BASE/a/login" | head -4
echo "=== probe3 ==="
curl -s -b "$CJ" -c "$CJ" "$BASE/_p3.jsp" | head -80
echo "=== UserUtils 类所在 jar 检查 ==="
ls -la $W/WEB-INF/classes/com/thinkgem/jeesite/modules/sys/utils/UserUtils.class
for j in $W/WEB-INF/lib/*.jar; do
  if unzip -l "$j" 2>/dev/null | grep -q 'com/thinkgem/jeesite/modules/sys/utils/UserUtils.class'; then echo "FOUND in $j"; fi
done
echo "=== MD5 of class ==="
md5sum $W/WEB-INF/classes/com/thinkgem/jeesite/modules/sys/utils/UserUtils.class
echo "=== Principal 类方法 ==="
CP=$W/WEB-INF/classes
docker run --rm -v "$W:$W" maven:3.8.6-jdk-8 bash -c "javap -p -c -classpath $CP 'com.thinkgem.jeesite.modules.sys.security.SystemAuthorizingRealm\$Principal' | head -60" 2>&1
