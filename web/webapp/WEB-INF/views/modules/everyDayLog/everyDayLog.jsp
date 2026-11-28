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
	.tpl-portlet {
		padding: 12px 20px 15px;
		background-color: #F8F9FA;
		border-radius: 4px;
	}
	.fang{
		background-color: #ffffff;
		border-radius: 6px;
		border:0px solid;
		color: #818183;
	}
	.table > thead > tr > th,
	.table > tbody > tr > th,
	.table > tfoot > tr > th,
	.table > thead > tr > td,
	.table > tbody > tr > td,
	.table > tfoot > tr > td {
		border-top: 1px solid #c6c7c8;
		border-bottom: 1px solid #c6c7c8;
		border-left: 0px solid #c6c7c8;
	}
	.btn-default {
		color: #818183;
		background-color: #ffffff;
		border-color: #ffffff;
	}
	.pagination>li>a, .pagination>li>span{
		background-color: #ffffff;
		border: 1px solid #ffffff;
	}
	.pagination>.disabled>a,
	.pagination>.disabled>a:focus,
	.pagination>.disabled>a:hover,
	.pagination>.disabled>span,
	.pagination>.disabled>span:focus,
	.pagination>.disabled>span:hover{
		color: #9579b3;
		background-color: #ffffff;
		border-color: #ffffff;
	}
	.btn-primary{
		background: #9579b3;
		border-color:#9579b3
	}

	table td{
		max-width: 300px;
		word-wrap:break-word;
		text-overflow:ellipsis;
		white-space:nowrap;
		overflow:hidden;
	}
	table td:hover{
		white-space:normal;
		overflow:auto;
	}
    .language-dis{
        display: none;
    }
</style>
<body>

<div class="panel panel-default" style="width: 100%;margin-left: 0;margin-top:0px;border-radius:0px;">
	<div class="panel-heading CN">玩家遊戲記錄(請根據玩家ID查詢)</div>
    <div class="panel-heading EN">Player Game Record (Please check according to the player account)</div>
	<div class="panel-body"  style="margin-top: 0px;margin-bottom: 0px;background: #F8F9FA">
		<div class="row">
			<div class="am-u-md-12 am-u-sm-12 row-mb">
				<div class="tpl-portlet">
					<div class="tpl-portlet-title" style="margin-bottom: 0px">
						<form id="formSearch" class="form-horizontal">
							<div class="form-group">
								<label class="control-label col-sm-1 CN" for="userId">玩家ID:</label>
                                <label class="control-label col-sm-1 EN" for="userId">User Account:</label>
								<div class="col-sm-1" style="padding-top: 4px">
									<input type='text' class="form-control fang" id='userId'  placeholder="玩家ID"/>
								</div>
								<div class="col-sm-2" style="padding-top: 4px">
									<a class='input-group date' id='datetimepicker3'>
										<input type='text' class="form-control fang" id='logDayBegin'  placeholder="開始日期"/>
										<span class="input-group-addon fang">
										<span class="glyphicon glyphicon-calendar"></span>
										</span>
									</a>
								</div>
								<label class="control-label col-sm-1 CN" style="width: 50px">到:</label>
								<label class="control-label col-sm-1 EN" style="width: 50px">To:</label>
								<div class="col-sm-2" style="padding-top: 4px">
									<a class='input-group date' id='datetimepicker4'>
										<input type='text' class="form-control fang" id='logDayEnd' placeholder="結束日期"/>
										<span class="input-group-addon fang">
									<span class="glyphicon glyphicon-calendar"></span>
									</span>
									</a>
								</div>

								<div class="col-sm-2" style="padding-top: 4px">
									<select name="gamePerformances" id="gamePerformances" class="form-control fang">

									</select>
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
	</div>
</div>


<div class="panel panel-default" style="width: 100%;margin-left: 0;margin-top:0px;border-radius:0px;">
	<div class="panel-heading CN">轉賬記錄</div>
    <div class="panel-heading EN">Transfer Record</div>
	<div class="panel-body"  style="margin-top: 0px;margin-bottom: 0px;background: #F8F9FA">
		<div class="row">
			<div class="am-u-md-12 am-u-sm-12 row-mb">
				<div class="tpl-portlet">
					<div class="tpl-portlet-title" style="margin-bottom: 0px">
						<form id="formSearchBank" class="form-horizontal">
							<div class="form-group">
								<div class="col-sm-4" style="padding-top: 4px">
									<label class="control-label col-sm-3 CN" for="sourceUserId">轉賬人ID:</label>
                                    <label class="control-label col-sm-3 EN" for="sourceUserId">Transfer Account:</label>
									<div class="col-sm-3" style="padding-top: 4px">
										<input type='text' class="form-control fang" id='sourceUserId'  placeholder="轉賬人ID"/>
									</div>
									<label class="control-label col-sm-3 CN" for="targetUserId">被轉人ID:</label>
                                    <label class="control-label col-sm-3 EN" for="targetUserId">Transferred Account:</label>
									<div class="col-sm-3" style="padding-top: 4px">
										<input type='text' class="form-control fang" id='targetUserId'  placeholder="被轉人ID"/>
									</div>
								</div>
								<div class="col-sm-5" style="padding-top: 4px">
									<div class="col-sm-4" style="padding-top: 4px">
										<a class='input-group date' id='datetimepicker1'>
											<input type='text' class="form-control fang" id='begindate'  placeholder="開始日期"/>
											<span class="input-group-addon fang">
											<span class="glyphicon glyphicon-calendar"></span>
											</span>
										</a>
									</div>
									<label class="control-label col-sm-2 CN" for="datetimepicker2" style="width: 50px">到:</label>
                                    <label class="control-label col-sm-2 EN" for="datetimepicker2" style="width: 50px">To:</label>
									<div class="col-sm-4" style="padding-top: 4px">
										<a class='input-group date' id='datetimepicker2'>
											<input type='text' class="form-control fang" id='enddate' placeholder="結束日期"/>
											<span class="input-group-addon fang">
										<span class="glyphicon glyphicon-calendar"></span>
										</span>
										</a>
									</div>
									<div class="col-sm-2" style="padding-top: 4px">
										<select class="form-control fang" id="insureType" style="width: 120px;">
											<option class="CN" value="0">請選擇</option>
											<option class="CN" value="3">轉賬</option>
											<option class="CN" value="4">新手卡</option>
											<option class="CN" value="5">充值卡</option>
                                            <option class="EN" value="3">Transfer</option>
                                            <option class="EN" value="4">Novice card</option>
                                            <option class="EN" value="5">Recharge card</option>
										</select>
									</div>
								</div>
								<div class="col-sm-3" style="text-align:left;">
									<button id="queryBank" type="button" style="margin-left:50px" class="btn btn-primary">查詢</button>
									<button id="resetBank" type="button" style="margin-left:50px" class="btn btn-primary">重置</button>
								</div>
							</div>
						</form>
					</div>
					<div class="tpl-scrollable">
						<table id="maintableBank" >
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
    <script type="text/javascript" src="${ctxStatic}/project_js/everyDayLog.js?randomId=<%=Math.random()%>"></script>
</body>
</html>