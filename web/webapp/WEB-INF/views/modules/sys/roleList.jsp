<%@ page contentType="text/html;charset=UTF-8" %>
<%@ include file="/WEB-INF/views/include/taglib.jsp"%>
<html>
<head>
	<title>角色管理</title>
	<meta name="decorator" content="default"/>
</head>
<body>
	<ul class="nav nav-tabs">
		<li class="active"><a style="color: #7658b9" href="${ctx}/sys/role/">角色列表</a></li>
		<shiro:hasPermission name="sys:role:edit"><li><a style="color: #7658b9" href="${ctx}/sys/role/form">角色添加</a></li></shiro:hasPermission>
	</ul>
	<sys:message content="${message}"/>
	<table id="contentTable" class="table table-striped table-bordered table-condensed">
		<tr><th>角色名稱</th><th>數據範圍</th><shiro:hasPermission name="sys:role:edit"><th>操作</th></shiro:hasPermission></tr>
		<c:forEach items="${list}" var="role">
			<tr>
				<td><a style="color: #7658b9" href="form?id=${role.id}">${role.name}</a></td>
				<td>${fns:getDictLabel(role.dataScope, 'sys_data_scope', '無')}</td>
				<shiro:hasPermission name="sys:role:edit"><td>
					<a style="color: #7658b9" href="${ctx}/sys/role/assign?id=${role.id}">分配</a>
					<c:if test="${(role.sysData eq fns:getDictValue('是', 'yes_no', '1') && fns:getUser().admin)||!(role.sysData eq fns:getDictValue('是', 'yes_no', '1'))}">
						<a style="color: #7658b9" href="${ctx}/sys/role/form?id=${role.id}">修改</a>
					</c:if>
					<a style="color: #7658b9" href="${ctx}/sys/role/delete?id=${role.id}" onclick="return confirmx('確認要刪除該角色嗎？', this.href)">删除</a>
				</td></shiro:hasPermission>	
			</tr>
		</c:forEach>
	</table>
</body>
</html>