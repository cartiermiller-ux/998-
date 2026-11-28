<%@ page contentType="text/html;charset=UTF-8" %>
<%@ include file="/WEB-INF/views/include/taglib.jsp"%>
<html>
<head>
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
	<title>analysispay</title>
	<link rel="stylesheet" href="${ctxStatic}/bootstrap-3/css/bootstrap.min.css">
	<link rel="stylesheet" href="${ctxStatic}/amazeui/css/amazeui.min.css">
	<link rel="stylesheet" href="${ctxStatic}/amazeui/css/admin.css">
	<link rel="stylesheet" href="${ctxStatic}/amazeui/css/app.css">
	<link rel="stylesheet" href="${ctxStatic}/bootstraptable/bootstrap-table.css">
	<link rel="stylesheet" href="${ctxStatic}/simpleAlert/css/simpleAlert.css">
	<link rel="stylesheet" href="${ctxStatic}/msgbox/msgbox.css">
	<link rel="stylesheet" href="${ctxStatic}/font-awesome-4.7.0/css/font-awesome.min.css">
	<%--<link rel="stylesheet" href="${ctxStatic}/project_css/font.css">--%>
	<link rel="stylesheet" href="${ctxStatic}/project_css/style.css">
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
	.fang{
		border-radius:0px	;
	}
	table thead tr th{
		background: #37414b;
		color: white;
	}
</style>
<body>
<%--<div class="market-updates">--%>
	<%--<div class="col-md-3 market-update-gd">--%>
		<%--<div class="market-update-block clr-block-2">--%>
			<%--<div class="col-md-4 market-update-right">--%>
				<%--<i class="fa fa-eye"> </i>--%>
			<%--</div>--%>
			<%--<div class="col-md-8 market-update-left">--%>
				<%--<h4>總天數</h4>--%>
				<%--<h3 id="totalDay"></h3>--%>
				<%--<p>累计天數</p>--%>
			<%--</div>--%>
			<%--<div class="clearfix"> </div>--%>
		<%--</div>--%>
	<%--</div>--%>
	<%--<div class="col-md-3 market-update-gd">--%>
		<%--<div class="market-update-block clr-block-1">--%>
			<%--<div class="col-md-4 market-update-right">--%>
				<%--<i class="fa fa-users"></i>--%>
			<%--</div>--%>
			<%--<div class="col-md-8 market-update-left">--%>
				<%--<h4>總充值人數</h4>--%>
				<%--<h3 id="TotalUserNum"></h3>--%>
				<%--<p>统计時間内充值人數</p>--%>
			<%--</div>--%>
			<%--<div class="clearfix"> </div>--%>
		<%--</div>--%>
	<%--</div>--%>
	<%--<div class="col-md-3 market-update-gd">--%>
		<%--<div class="market-update-block clr-block-4">--%>
			<%--<div class="col-md-4 market-update-right">--%>
				<%--<i class="fa fa-shopping-cart" aria-hidden="true"></i>--%>
			<%--</div>--%>
			<%--<div class="col-md-8 market-update-left">--%>
				<%--<h4>總充值次數</h4>--%>
				<%--<h3 id="TotalTimes"></h3>--%>
				<%--<p>统计時間内充值次數</p>--%>
			<%--</div>--%>
			<%--<div class="clearfix"> </div>--%>
		<%--</div>--%>
	<%--</div>--%>
	<%--<div class="col-md-3 market-update-gd">--%>
		<%--<div class="market-update-block clr-block-3">--%>
			<%--<div class="col-md-4 market-update-right">--%>
				<%--<i class="fa fa-usd"></i>--%>
			<%--</div>--%>
			<%--<div class="col-md-8 market-update-left">--%>
				<%--<h4>總收入金额</h4>--%>
				<%--<h3 id="TotalPay"></h3>--%>
				<%--<p>统计時間内充值金额</p>--%>
			<%--</div>--%>
			<%--<div class="clearfix"> </div>--%>
		<%--</div>--%>
	<%--</div>--%>
	<%--<div class="clearfix"> </div>--%>
<%--</div>--%>

<div class="panel panel-default" style="width: 100%;margin-left: 0;margin-top:0px;border-radius:0px;">
	<div class="panel-body"  style="margin-top: 0px;margin-bottom: 0px">
		<div class="row">
			<div class="am-u-md-12 am-u-sm-12 row-mb">
				<div class="tpl-portlet">
					<div class="tpl-portlet-title" style="margin-bottom: 0px">
						<form id="formSearch" class="form-horizontal">
							<div class="form-group">
								<div class="col-sm-2" style="padding-top: 4px">
									<a class='input-group date' id='datetimepicker1'>
										<input type='text' class="form-control fang" id='begindate'  placeholder="開始日期"/>
										<span class="input-group-addon fang">
										<span class="glyphicon glyphicon-calendar"></span>
										</span>
									</a>
								</div>
								<label class="control-label col-sm-1" for="datetimepicker2" style="width: 50px">到:</label>
								<div class="col-sm-2" style="padding-top: 4px">
									<a class='input-group date' id='datetimepicker2'>
										<input type='text' class="form-control fang" id='enddate' />
										<span class="input-group-addon fang">
									<span class="glyphicon glyphicon-calendar"></span>
									</span>
									</a>
								</div>
								<label class="control-label col-sm-1" for="datetimepicker2" >類型:</label>
								<div class="col-sm-1" style="padding-top: 4px">
									<select id="type" class="form-control fang">
										<option value="">請選擇</option>
										<option value="3">新手卡</option>
										<option value="5">充值卡</option>
									</select>
								</div>
								<%--<label class="control-label col-sm-1" for="orderID">订单号:</label>--%>
								<%--<div class="col-sm-2" style="padding-top: 4px">--%>
									<%--<input id="orderID" type="text" class="form-control fang" placeholder="玩家ID">--%>
								<%--</div>--%>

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
	<script type="text/javascript" src="${ctxStatic}/bootstrap-datetimepicker/moment-with-locales.js"></script>
	<script type="text/javascript" src="${ctxStatic}/bootstrap-datetimepicker/bootstrap-datetimepicker.min.js"></script>
	<script type="text/javascript" src="${ctxStatic}/bootstrap-datetimepicker/bootstrap-datetimepicker.zh-CN.js"></script>
	<script type="text/javascript" src="${ctxStatic}/project_js/createSerialLog.js"></script>
</body>
</html>