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
	.form-control{
		width: 20%;
	}
	.help-block{
		font-size: 5px;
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
	.nav-tabs>li.active>a, .nav-tabs>li.active>a:focus, .nav-tabs>li.active>a:hover {
		color: #FEFEFE;
		cursor: default;
		background-color: #6e51af;
		border: 1px solid #6e51af;
	}
</style>
<body>
<ul class="nav nav-tabs">
	<li ><a href="${ctx}/serial/serialdata/webSerialnumber">兌換碼列表</a></li>
	<li class="active"><a href="${ctx}/serial/serialdata/webSerialnumber/SaveSerialMain">兌換碼生成</a></li>
</ul>

<div class="panel panel-default" style="width: 100%;margin-left: 0;margin-top:0px;border-radius:0px;border: 0px solid">
	<div class="panel-body"  style="margin-top: 0px;margin-bottom: 0px;background-color: #F8F9FA;">
		<form class="form-horizontal" style="margin-left: 50px;">
			<fieldset>
				<div id="legend" class="">
					<legend class="">兌換碼生成</legend>
				</div>
				<div class="control-group">
					<label class="control-label">兌換碼類型</label>
					<div class="controls">
						<select id="redeemCode" class="input-xlarge form-control">
							<option value="0">新手卡</option>
							<option value="1">充值卡</option>
						</select>
						<p class="help-block"><i class="fa fa-exclamation-circle"></i> 新手卡每個玩家只能使用一次,充值卡不限使用張數</p>
					</div>
				</div>
				<div class="control-group">
					<label class="control-label" for="coin">金額</label>
					<div class="controls">
						<input id="coin" type="text" placeholder="兌換碼金额" class="input-xlarge form-control" style="background: #ffffff">
						<p class="help-block"><i class="fa fa-exclamation-circle"></i> 可兌換金額,新手卡默認為100000,充值卡默認為880000</p>
					</div>
				</div>

				<div class="control-group">
					<label class="control-label" for="num">生成數量</label>
					<div class="controls">
						<input id="num" type="text" placeholder="兌換碼生成數量" class="input-xlarge form-control">
						<p class="help-block"><i class="fa fa-exclamation-circle"></i> 生成兌換碼數量</p>
					</div>
				</div>

				<div class="control-group">
					<label class="control-label" for="prefix">兌換碼前綴</label>
					<div class="controls">
						<input id="prefix" type="text" placeholder="兌換碼前缀" class="input-xlarge form-control">
						<p class="help-block"><i class="fa fa-exclamation-circle"></i> 兌換碼生成前缀</p>
					</div>
				</div>

				<div class="control-group">
					<label class="control-label" for="remark">備註</label>
					<div class="controls">
						<textarea id="remark" type="text" placeholder="備註" class="input-xlarge form-control"></textarea>
					</div>
				</div>
				<div class="control-group">
					<button id="createCard" type="button" class="btn btn-primary" style="margin-top: 10px">生成</button>
				</div>
			</fieldset>
		</form>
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
<script type="text/javascript" src="${ctxStatic}/project_js/serialNumberCreate.js"></script>
</body>
</html>