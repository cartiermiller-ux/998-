<%@ page contentType="text/html;charset=UTF-8" %>
<%@ include file="/WEB-INF/views/include/taglib.jsp"%>
<!DOCTYPE html>
<html>
<head>
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
	<title></title>
	<link rel="stylesheet" href="${ctxStatic}/bootstrap-3/css/bootstrap.min.css">
	<link rel="stylesheet" href="${ctxStatic}/bootstraptable/bootstrap-table.css">
</head>
<body>
<div class="panel-body" style="padding-bottom:0px;">
	<div class="panel panel-default">
		<div class="panel-heading">查詢條件</div>
		<div class="panel-body">
			<form id="formSearch" class="form-horizontal">
				<div class="form-group" style="margin-top:15px">
					<label class="control-label col-sm-1" for="txt_search_departmentname">部門名稱</label>
					<div class="col-sm-3">
						<input type="text" class="form-control" id="txt_search_departmentname">
					</div>
					<label class="control-label col-sm-1" for="txt_search_statu">狀態</label>
					<div class="col-sm-3">
						<input type="text" class="form-control" id="txt_search_statu">
					</div>
					<div class="col-sm-4" style="text-align:left;">
						<button type="button" style="margin-left:50px" id="btn_query" class="btn btn-primary">查詢</button>
					</div>
				</div>
			</form>
		</div>
	</div>

	<div id="toolbar" class="btn-group">
		<button id="btn_add" type="button" class="btn btn-default">
			<span class="glyphicon glyphicon-plus" aria-hidden="true"></span>新增
		</button>
		<button id="btn_edit" type="button" class="btn btn-default">
			<span class="glyphicon glyphicon-pencil" aria-hidden="true"></span>修改
		</button>
		<button id="btn_delete" type="button" class="btn btn-default">
			<span class="glyphicon glyphicon-remove" aria-hidden="true"></span>刪除
		</button>
	</div>
	<table id="tb_departments"></table>
</div>

	<script type="text/javascript" src="${ctxStatic}/jquery/jquery-1.9.1.min.js"></script>
	<script type="text/javascript" src="${ctxStatic}/bootstrap-3/js/bootstrap.min.js"></script>
	<script type="text/javascript" src="${ctxStatic}/bootstraptable/bootstrap-table.min.js"></script>
	<script type="text/javascript" src="${ctxStatic}/bootstraptable/locale/bootstrap-table-zh-CN.min.js"></script>
	<script type="text/javascript" src="${ctxStatic}/echarts/echarts.common.min.js"></script>
</body>
</html>
