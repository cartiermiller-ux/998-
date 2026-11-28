<%@ page contentType="text/html;charset=UTF-8" %>
<%@ include file="/WEB-INF/views/include/taglib.jsp"%>
<html>
<head>
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
	<title>onlineOder</title>
	<link rel="stylesheet" href="${ctxStatic}/bootstrap-3/css/bootstrap.min.css">
	<link rel="stylesheet" href="${ctxStatic}/amazeui/css/amazeui.min.css">
	<link rel="stylesheet" href="${ctxStatic}/amazeui/css/admin.css">
	<link rel="stylesheet" href="${ctxStatic}/amazeui/css/app.css">
	<link rel="stylesheet" href="${ctxStatic}/bootstraptable/bootstrap-table.css">
	<link rel="stylesheet" href="${ctxStatic}/simpleAlert/css/simpleAlert.css">
	<link rel="stylesheet" href="${ctxStatic}/msgbox/msgbox.css">
</head>
<style>
	.pageBtn {
		display: inline-block;
		padding: 6px 12px;
		margin-bottom: 0;
		font-size: 10px;
		font-weight: 400;
		line-height: 1.42857143;
		text-align: center;
		white-space: nowrap;
		vertical-align: middle;
		-ms-touch-action: manipulation;
		touch-action: manipulation;
		cursor: pointer;
		-webkit-user-select: none;
		-moz-user-select: none;
		-ms-user-select: none;
		user-select: none;
		background-image: none;
		border: 1px solid transparent;
		border-radius: 4px;
	}
	.pageNum {
		width: 40px;
		border-radius: 3px;
		border:1px solid;
	}
	.goPage {
		float: right;
		margin-left: 5px;
		margin-top: 13px;
		height: 30px;
	}
	.goPage pageBtn{
		border:1px solid;
		font-size: 10px;
	}
	.fang {
		border-radius: 0px
	}
	table thead tr th{
		background: #37414b;
		color: white;
	}
</style>

<body>
<div class="row">
	<div class="am-u-md-12 am-u-sm-12 row-mb">
		<div class="tpl-portlet">
			<div class="tpl-portlet-title">
				<form id="formSearch" class="form-horizontal">
					<div class="form-group" style="margin-top:15px">
						<label class="control-label col-sm-1" for="userid">玩家ID:</label>
						<div class="col-sm-2" style="padding-top: 4px">
							<input id="userid" type="text" class="form-control fang" placeholder="玩家ID">
						</div>
						<label class="control-label col-sm-1" for="NickName">玩家暱稱:</label>
						<div class="col-sm-2" style="padding-top: 4px">
							<input id="NickName" type="text" class="form-control fang" PLACEHOLDER="玩家暱稱">
						</div>
						<label class="control-label col-sm-1" for="orderID">訂單號:</label>
						<div class="col-sm-2" style="padding-top: 4px">
							<input id="orderID" type="text" class="form-control fang" placeholder="玩家ID">
						</div>

						<div class="col-sm-3" style="text-align:left;">
							<button id="query" type="button" style="margin-left:50px" class="btn btn-primary">查詢</button>
							<button id="reset" type="button" style="margin-left:50px" class="btn btn-primary">重置</button>
						</div>
					</div>
				</form>
			</div>
			<div class="tpl-scrollable">
				<table id="maintable" >
				</table>
			</div>
		</div>
	</div>
</div>

<script>
	ctx = '${ctx}';
</script>
	<script type="text/javascript" src="${ctxStatic}/jquery/jquery-1.9.1.min.js"></script>
	<script type="text/javascript" src="${ctxStatic}/bootstrap-3/js/bootstrap.min.js"></script>
	<script type="text/javascript" src="${ctxStatic}/amazeui/js/amazeui.min.js"></script>
	<script type="text/javascript" src="${ctxStatic}/amazeui/js/app.js"></script>
	<script type="text/javascript" src="${ctxStatic}/amazeui/js/iscroll.js"></script>
	<script type="text/javascript" src="${ctxStatic}/bootstraptable/bootstrap-table.js"></script>
	<script type="text/javascript" src="${ctxStatic}/bootstraptable/locale/bootstrap-table-zh-CN.min.js"></script>
	<script type="text/javascript" src="${ctxStatic}/simpleAlert/js/simpleAlert.js"></script>
	<script type="text/javascript" src="${ctxStatic}/msgbox/msgbox.js"></script>
	<script type="text/javascript" src="${ctxStatic}/project_js/OnlineOrder.js"></script>
</body>
</html>