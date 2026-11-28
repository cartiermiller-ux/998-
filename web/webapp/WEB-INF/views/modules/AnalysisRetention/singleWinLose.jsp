<%@ page contentType="text/html;charset=UTF-8" %>
<%@ include file="/WEB-INF/views/include/taglib.jsp"%>
<html>
<head>
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
	<title>analysisRetention</title>
	<link rel="stylesheet" href="${ctxStatic}/bootstrap-3/css/bootstrap.min.css">
	<link rel="stylesheet" href="${ctxStatic}/amazeui/css/amazeui.min.css">
	<link rel="stylesheet" href="${ctxStatic}/amazeui/css/admin.css">
	<link rel="stylesheet" href="${ctxStatic}/amazeui/css/app.css">
	<link rel="stylesheet" href="${ctxStatic}/bootstraptable/bootstrap-table.css">
	<link rel="stylesheet" href="${ctxStatic}/simpleAlert/css/simpleAlert.css">
	<link rel="stylesheet" href="${ctxStatic}/msgbox/msgbox.css">
	<link rel="stylesheet" href="${ctxStatic}/font-awesome-4.7.0/css/font-awesome.min.css">
	<%--<link rel="stylesheet" href="${ctxStatic}/project_css/style.css">--%>
	<link rel="stylesheet" href="${ctxStatic}/bootstrap-datetimepicker/bootstrap-datetimepicker.min.css">
</head>
<style>
	.market-updates {
		margin: 1.5em 0;
	}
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
		background: #ffffff;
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
	table thead tr th{
		color: #ffffff;
		background: #9579B3;
	}
	table tbody tr td{
		background: #ffffff;
		color: #676767;
	}

	body {
		position: relative;
		background: #F8F9FA;
		font-family: "Segoe UI","Lucida Grande",Helvetica,Arial,"Microsoft YaHei",FreeSans,Arimo,"Droid Sans","wenquanyi micro hei","Hiragino Sans GB","Hiragino Sans GB W3",FontAwesome,sans-serif;
		font-weight: 400;
		line-height: 1.6;
		color: #7658b9;
		font-size: 1.6rem;
	}
	.fang{
		background-color: #ffffff;
		border-radius: 6px;
		border:0px solid;
		color: #818183;
	}
	.btn-primary{
		background: #9579b3;
		border-color:#9579b3
	}
	.language-dis{
		display: none;
	}
</style>
<body>
<div class="panel panel-default" style="width: 100%;margin-left: 0;margin-top:0px;border-radius:0px;background-color: #F8F9FA;border:0px solid;">
	<div class="panel-body"  style="margin-top: 15px;margin-bottom: 0px;">
		<div class="row">
			<div class="col-sm-3" style="padding-top: 4px">
				<a class='input-group date' id='datetimepicker3'>
					<input type='text' class="form-control fang" id='pictureDate'  placeholder="選擇日期"/>
					<span class="input-group-addon fang">
					<span class="glyphicon glyphicon-calendar"></span>
					</span>
				</a>
			</div>
			<div class="col-sm-3" style="text-align:left;">
				<button id="queryPicture" type="button" style="margin-left:50px" class="btn btn-primary">查詢</button>
				<button id="resetPicture" type="button" style="margin-left:50px" class="btn btn-primary">重置</button>
			</div>
		</div>
		<div class="row" style="margin-top: 10px;">
			<div class="col-xs-3">
				<div id="top1" style="height: 800px;width: 1700px"></div>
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
	<script type="text/javascript" src="${ctxStatic}/echarts/echarts.common.min.js"></script>
	<script type="text/javascript" src="${ctxStatic}/bootstrap-datetimepicker/moment-with-locales.js"></script>
	<script type="text/javascript" src="${ctxStatic}/bootstrap-datetimepicker/bootstrap-datetimepicker.min.js"></script>
	<script type="text/javascript" src="${ctxStatic}/bootstrap-datetimepicker/bootstrap-datetimepicker.zh-CN.js"></script>
	<script type="text/javascript" src="${ctxStatic}/project_js/singleWinLose.js?randomId=<%=Math.random()%>"></script>
</body>
</html>