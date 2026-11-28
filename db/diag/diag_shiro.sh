#!/bin/bash
# Shiro subject/principal 探针 + doGetAuthorizationInfo 字节码
set -u
W=/www/docker/mtmjhl/web/webapp
BASE=http://127.0.0.1:8095
CJ=/tmp/jeesite_cookies.txt
PROBE=$W/_shiro_probe.jsp
SAPASS='MtRoot2026Xz9!'
SQLCMD=/opt/mssql-tools18/bin/sqlcmd
cat > "$PROBE" <<'JSPEOF'
<%@ page import="org.apache.shiro.SecurityUtils,org.apache.shiro.subject.Subject,java.util.*" contentType="text/plain;charset=UTF-8" session="false" %><%
try {
  Subject s = SecurityUtils.getSubject();
  out.println("subject=" + s);
  Object p = (s == null) ? null : s.getPrincipal();
  out.println("principal=" + p);
  out.println("principalClass=" + (p == null ? "NULL" : p.getClass().getName()));
  out.println("authenticated=" + (s == null ? "NULL" : s.isAuthenticated()));
  out.println("remembered=" + (s == null ? "NULL" : s.isRemembered()));
  out.println("principals=" + (s == null ? "NULL" : s.getPrincipals()));
  out.println("session=" + (s == null ? "NULL" : s.getSession(false)));
  out.println("userId=" + com.thinkgem.jeesite.modules.sys.utils.UserUtils.getUser().getId());
  out.println("loginName=" + com.thinkgem.jeesite.modules.sys.utils.UserUtils.getUser().getLoginName());
} catch (Throwable t) {
  out.println("EXC=" + t);
  java.io.StringWriter sw = new java.io.StringWriter();
  t.printStackTrace(new java.io.PrintWriter(sw));
  out.println(sw.toString());
}
%>
JSPEOF
chmod 644 "$PROBE"
CAPJSP=$W/_captcha_probe.jsp
cat > "$CAPJSP" <<'JSPEOF'
<%@ page contentType="text/plain;charset=UTF-8" %><% Object c = session.getAttribute("validateCode"); out.print(c == null ? "NULL" : c.toString()); %>
JSPEOF
chmod 644 "$CAPJSP"
cleanup() { rm -f "$PROBE" "$CAPJSP"; echo "[cleanup] removed probe jsps"; }
trap cleanup EXIT

echo "=== 1) 重新走登录 ==="
rm -f "$CJ"
curl -s -c "$CJ" -o /dev/null "$BASE/a/login"
curl -s -b "$CJ" -c "$CJ" -o /tmp/captcha.jpg "$BASE/servlet/validateCodeServlet"
CAPTCHA=$(curl -s -b "$CJ" -c "$CJ" "$BASE/_captcha_probe.jsp" 2>/dev/null | tr -d ' \r\n\t')
echo "captcha=$CAPTCHA"
curl -s -i -b "$CJ" -c "$CJ" --data-urlencode "username=thinkge" --data-urlencode "password=Admin123456" --data-urlencode "validateCode=$CAPTCHA" --data-urlencode "mobileLogin=false" "$BASE/a/login" | head -8
echo "--- cookie jar ---"; cat "$CJ"

echo "=== 2) 先看 /a/ 的探针结果（直接打开，ShiroFilter 会绑定 subject） ==="
curl -s -b "$CJ" -c "$CJ" -o /tmp/probe.txt -w 'probe HTTP %{http_code}\n' "$BASE/_shiro_probe.jsp"
cat /tmp/probe.txt

echo "=== 3) /a/ 页面 ==="
curl -s -b "$CJ" -o /tmp/index.html -w 'GET /a/ -> HTTP %{http_code} size=%{size_download}\n' "$BASE/a/"

echo "=== 4) realm.doGetAuthorizationInfo 字节码 (line 100-160) ==="
CP=$W/WEB-INF/classes
docker run --rm -v "$W:$W" maven:3.8.6-jdk-8 bash -c "javap -p -c -l -classpath $CP com.thinkgem.jeesite.modules.sys.security.SystemAuthorizingRealm > /tmp/r.txt 2>&1; sed -n '/doGetAuthorizationInfo/,/LineNumberTable/p' /tmp/r.txt | tail -120" 2>&1
echo "=== 5) sys_user + 菜单数据量 ==="
docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -W -Q "SET NOCOUNT ON; SELECT COUNT(*) AS menus FROM THTreasureDB.dbo.sys_menu; SELECT COUNT(*) AS role_menu FROM THTreasureDB.dbo.sys_role_menu; SELECT id, login_name, name, login_flag, del_flag FROM THTreasureDB.dbo.sys_user; SELECT * FROM THTreasureDB.dbo.sys_role WHERE id='1'"
