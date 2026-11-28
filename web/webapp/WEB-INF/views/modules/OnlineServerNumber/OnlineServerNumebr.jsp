<%@ page contentType="text/html;charset=UTF-8" %>
<%@ include file="/WEB-INF/views/include/taglib.jsp"%>
<html>
<head>
	<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate" />
	<meta http-equiv="Pragma" content="no-cache" />
	<meta http-equiv="Expires" content="0" />
	<title>服務器實時在線人數統計</title>
	<link rel="stylesheet" href="${ctxStatic}/bootstrap-3/css/bootstrap.min.css">
	<link rel="stylesheet" href="${ctxStatic}/bootstrap-datetimepicker/bootstrap-datetimepicker.min.css">

	<link rel="stylesheet" href="${ctxStatic}/amazeui/css/amazeui.min.css">
	<link rel="stylesheet" href="${ctxStatic}/amazeui/css/admin.css">
	<link rel="stylesheet" href="${ctxStatic}/amazeui/css/app.css">
	<link rel="stylesheet" href="${ctxStatic}/amazeui/zeroModal.css">
	<link rel="stylesheet" href="${ctxStatic}/bootstraptable/bootstrap-table.css">
	<link rel="stylesheet" href="${ctxStatic}/simpleAlert/css/simpleAlert.css">
	<link rel="stylesheet" href="${ctxStatic}/msgbox/msgbox.css">
	<link rel="stylesheet" href="${ctxStatic}/bootstrap-3/css/bootstrap-switch.min.css">
	<link rel="stylesheet" href="${ctxStatic}/rangeslider/css/rangeslider.css">
</head>
<style>
	.fang{
		background-color: #ffffff;
		border-radius: 6px;
		border:0px solid;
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

	.panel-body div {
		float: left;
	}
	label{
		color: #7658b9;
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
	<div class="panel" style="background-color: #F8F9FA;margin: 0px">
		<div class="panel-heading" style="background-color: #F8F9FA">
			<div class="col-xs-3">
				<div id="heading" style="height: 400px;width: 450px"></div>
			</div>
			<div class="col-xs-8">
				<div style="margin-left: 5%">
					<a class='input-group date' id='datetimepicker1' style="width: 25%;float: left;">
						<input type='text' class="form-control fang" id='begindate'  placeholder="日期選擇" />
						<span class="input-group-addon fang">
							<span class="glyphicon glyphicon-calendar"></span>
						</span>
					</a>
					<button id="query" type="button" style="margin-left:50px;float: left;" class="btn btn-primary">查詢</button>
					<button id="reset" type="button" style="margin-left:50px;float: left;" class="btn btn-primary">重置</button>
				</div>
				<div id="totalData" style="height: 400px;width: 1200px;padding-left: 25px;margin-top:50px"></div>
			</div>
			<div class="col-xs-1">
				<label class="CN" for="totalMax" style="padding-top: 10px">今日最高玩家數</label>
				<label class="EN" for="totalMax" style="padding-top: 10px">Maximum</label>
				<input style="background:#ffffff " id="totalMax" name="totalMax" type="text" class="form-control" disabled>
				<label class="CN" style="padding-top: 10px" for="totalMin">今日最低玩家數</label>
				<label class="EN" style="padding-top: 10px" for="totalMin">Minimum</label>
				<input style="background:#ffffff " id="totalMin" name="totalMin" type="text" class="form-control" disabled>
				<label class="CN" style="padding-top: 10px" for="average">今日平均遊戲人數</label>
				<label class="EN" style="padding-top: 10px" for="average">Average</label>
				<input style="background:#ffffff " id="average" name="average" type="text" class="form-control" disabled>
			</div>
		</div>
		<div class="panel-body" style="background-color: #F8F9FA">
			<div id="buttom1" style="height: 300px;width: 100%;"></div>
		</div>
	</div>

	<script>
		ctx = "${ctx}";
	</script>
	<script type="text/javascript" src="${ctxStatic}/jquery/jquery-1.9.1.min.js"></script>
	<script type="text/javascript" src="${ctxStatic}/bootstrap-3/js/bootstrap.min.js"></script>
	<script type="text/javascript" src="${ctxStatic}/echarts/echarts.min.js"></script>
	<script type="text/javascript" src="${ctxStatic}/bootstrap-datetimepicker/moment-with-locales.js"></script>
	<script type="text/javascript" src="${ctxStatic}/bootstrap-datetimepicker/bootstrap-datetimepicker.min.js"></script>
	<script type="text/javascript" src="${ctxStatic}/bootstrap-datetimepicker/bootstrap-datetimepicker.zh-CN.js"></script>
	<script type="text/javascript" src="${ctxStatic}/project_js/usernumber.js?randomId=<%=Math.random()%>"></script>

</body>
</html>