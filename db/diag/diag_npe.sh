#!/bin/bash
# 诊断 /a/ NPE：UserUtils.getMenuList 相关
set -u
SAPASS='MtRoot2026Xz9!'
SQLCMD=/opt/mssql-tools18/bin/sqlcmd
echo "######## A) jeesite.log 首个异常（含 NPE 头部） ########"
grep -n "NullPointerException" -m 3 /www/docker/mtmjhl/log/web/jeesite/jeesite.log | head
echo "--- 第一处异常上下文 ---"
awk '/WARN|ERROR/{p=1} p' /www/docker/mtmjhl/log/web/jeesite/jeesite.log | head -40
echo
echo "######## B) UserUtils.getMenuList 反编译 ########"
W=/www/docker/mtmjhl/web/webapp; CP=$W/WEB-INF/classes
docker run --rm -v "$W:$W" maven:3.8.6-jdk-8 bash -c "javap -p -c -classpath $CP com.thinkgem.jeesite.modules.sys.utils.UserUtils | sed -n '/getMenuList/,/^$/p' | head -120" 2>&1
echo
echo "######## C) DB：用户/角色/菜单数据 ########"
sqlq() { docker exec -i mtmjhl-db "$SQLCMD" -S localhost -U sa -P "$SAPASS" -C -W -Q "$1"; }
sqlq "SET NOCOUNT ON; SELECT * FROM THTreasureDB.dbo.sys_user_role"
sqlq "SET NOCOUNT ON; SELECT id, name, enname, role_type, useable, del_flag FROM THTreasureDB.dbo.sys_role"
sqlq "SET NOCOUNT ON; SELECT COUNT(*) AS menu_cnt FROM THTreasureDB.dbo.sys_menu"
sqlq "SET NOCOUNT ON; SELECT COUNT(*) AS role_menu_cnt FROM THTreasureDB.dbo.sys_role_menu"
sqlq "SET NOCOUNT ON; SELECT TOP 10 id, parent_id, name, href, type, is_show, del_flag FROM THTreasureDB.dbo.sys_menu ORDER BY sort"
sqlq "SET NOCOUNT ON; SELECT TOP 5 id, login_name, name, company_id, office_id, photo, login_flag FROM THTreasureDB.dbo.sys_user"
echo
echo "######## D) User 实体 isAdmin/角色加载相关 ########"
docker run --rm -v "$W:$W" maven:3.8.6-jdk-8 bash -c "javap -p -classpath $CP com.thinkgem.jeesite.modules.sys.entity.User | grep -iE 'admin|role|menu'" 2>&1
