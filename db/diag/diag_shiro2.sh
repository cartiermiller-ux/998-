#!/bin/bash
# 更深的 Shiro 探针：直接在 JSP 里复现 getMenuList / isPermitted
set -u
W=/www/docker/mtmjhl/web/webapp
BASE=http://127.0.0.1:8095
CJ=/tmp/jeesite_cookies.txt
PROBE=$W/_shiro_probe2.jsp
CAPJSP=$W/_captcha_probe.jsp
SAPASS='MtRoot2026Xz9!'
SQLCMD=/opt/mssql-tools18/bin/sqlcmd

cat > "$CAPJSP" <<'JSPEOF'
<%@ page contentType="text/plain;charset=UTF-8" %><% Object c = session.getAttribute("validateCode"); out.print(c == null ? "NULL" : c.toString()); %>
JSPEOF
cat > "$PROBE" <<'JSPEOF'
<%@ page import="org.apache.shiro.SecurityUtils,org.apache.shiro.subject.Subject,java.util.*,com.thinkgem.jeesite.modules.sys.utils.UserUtils" contentType="text/plain;charset=UTF-8" %>
<%
try {
  Subject s = SecurityUtils.getSubject();
  out.println("principal=" + s.getPrincipal() + " class=" + (s.getPrincipal()==null?"NULL":s.getPrincipal().getClass().getName()));
  out.println("authenticated=" + s.isAuthenticated());
  try { out.println("UserUtils.getPrincipal()=" + UserUtils.getPrincipal()); } catch(Throwable t){ out.println("getPrincipal EXC="+t); }
  try { out.println("UserUtils.getUser().id=" + UserUtils.getUser().getId() + " login=" + UserUtils.getUser().getLoginName() + " isAdmin=" + UserUtils.getUser().isAdmin()); } catch(Throwable t){ out.println("getUser EXC="+t); }
  try { out.println("isPermitted(test)=" + s.isPermitted("test")); } catch(Throwable t){ out.println("isPermitted EXC="+t); }
  try { out.println("menuList.size=" + UserUtils.getMenuList().size()); } catch(Throwable t){ out.println("getMenuList EXC="+t); }
  try { out.println("session.menuList=" + session.getAttribute("menuList")); } catch(Throwable t){ out.println("sessionmenu EXC="+t); }
} catch (Throwable t) {
  out.println("EXC=" + t);
}
%>
JSPEOF
chmod 644 "$CAPJSP" "$PROBE"
cleanup() { rm -f "$PROBE" "$CAPJSP"; echo "[cleanup] removed probes"; }
trap cleanup EXIT

rm -f "$CJ"
curl -s -c "$CJ" -o /dev/null "$BASE/a/login"
curl -s -b "$CJ" -c "$CJ" -o /tmp/captcha.jpg "$BASE/servlet/validateCodeServlet"
CAPTCHA=$(curl -s -b "$CJ" -c "$CJ" "$BASE/_captcha_probe.jsp" | tr -d ' \r\n\t')
echo "captcha=$CAPTCHA"
curl -s -i -b "$CJ" -c "$CJ" --data-urlencode "username=thinkge" --data-urlencode "password=Admin123456" --data-urlencode "validateCode=$CAPTCHA" --data-urlencode "mobileLogin=false" "$BASE/a/login" | head -5

echo "=== probe ==="
curl -s -b "$CJ" -c "$CJ" -o /tmp/probe2.txt -w 'probe HTTP %{http_code}\n' "$BASE/_shiro_probe2.jsp"
cat /tmp/probe2.txt
echo "=== /a/ ==="
curl -s -b "$CJ" -o /tmp/index.html -w 'GET /a/ -> HTTP %{http_code} size=%{size_download}\n' "$BASE/a/"
echo "=== 最新 jeesite.log 异常 ==="
tail -40 /www/docker/mtmjhl/log/web/jeesite/jeesite.log | head -20
