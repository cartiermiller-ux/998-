<%@ page contentType="text/html;charset=UTF-8" %>
<%@ include file="/WEB-INF/views/include/taglib.jsp"%>
<!DOCTYPE html>
<html>
<head>
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
	<title></title>
	<link rel="stylesheet" href="${ctxStatic}/bootstrap-3/css/bootstrap.min.css">
	<link rel="stylesheet" href="${ctxStatic}/amazeui/css/amazeui.min.css">
	<link rel="stylesheet" href="${ctxStatic}/amazeui/css/admin.css">
	<link rel="stylesheet" href="${ctxStatic}/bootstraptable/bootstrap-table.css">
	<link rel="stylesheet" href="${ctxStatic}/simpleAlert/css/simpleAlert.css">
	<link rel="stylesheet" href="${ctxStatic}/msgbox/msgbox.css">
	<link rel="stylesheet" href="${ctxStatic}/font-awesome-4.7.0/css/font-awesome.css">
	<link rel="stylesheet" href="${ctxStatic}/bootstrap-switch-master/dist/css/bootstrap3/bootstrap-switch.css">

</head>
<style>
	.fang{
		border-radius:0px
	}
	.mar{
		margin-top:6px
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
	.left-position{
		float: left;
		margin-left: 45px;
	}
	table thead tr th{
		background: #37414b;
		color: white;
	}
	.hr1{
		height:1px;
		border:none;
		border-top:1px solid #000;
	}
	.center{
		text-align: center;
	}
</style>
<body>
	<div class="panel">
		<div class="panel-heading" style="text-align:center;font-size: 20px;">
			<strong>排行榜/客服配置</strong>
		</div>
		<div class="panel-body">
			<div class="row">
				<div class="col-sm-12">
					<label class="control-label col-sm-1" for="">排行榜開關:</label>
					<div class="col-sm-2">
						<div id="mySwitch" class="switch" data-on="primary" data-off="info">
							<input type="checkbox" checked />
						</div>
						<div style="margin-left: -120px;font-size: 5px;color:gray;"><span>ON為至尊玩家榜單,OFF為普通玩家榜單</span></div>
					</div>
				</div>
			</div>
			<hr class="hr1" />
			<div class="row" style="margin-top:20px">
				<div class="col-sm-12">
					<input id="customerServiceId" type="text" style="display: none">
					<label class="control-label col-sm-2 center" for="customerQQ">當前客服QQ:</label>
					<div class="col-sm-3">
						<input id="customerQQ" class="form-control fang" style="font-size: 15px" type="text" disabled>
					</div>
					<label class="control-label col-sm-2 center" for="customerQQModify">修改客服QQ:</label>
					<div class="col-sm-3">
						<input id="customerQQModify" class="form-control fang" style="font-size: 15px" type="text" placeholder="修改客服QQ">
					</div>
					<div class="col-sm-2">
						<button id="customerQQModifySure" class="btn btn-primary fang">修改</button>
					</div>
				</div>
			</div>
			<div class="row" style="margin-top:10px">
				<div class="col-sm-12">
					<label class="control-label col-sm-2 center" for="customerQQ">當前客服微信:</label>
					<div class="col-sm-3">
						<input id="customerWeixin" class="form-control fang" style="font-size: 15px" type="text" disabled>
					</div>
					<label class="control-label col-sm-2 center" for="customerQQ">修改客服微信:</label>
					<div class="col-sm-3">
						<input id="customerWeixinModify" class="form-control fang" style="font-size: 15px" type="text" placeholder="修改客服微信">
					</div>
					<div class="col-sm-2">
						<button id="customerWeixinModifySure" class="btn btn-primary fang">修改</button>
					</div>
				</div>
			</div>
			<div class="row" style="margin-top:10px">
				<div class="col-sm-12">
					<label class="control-label col-sm-2 center" for="customerPhone">當前客服電話:</label>
					<div class="col-sm-3">
						<input id="customerPhone" class="form-control fang" style="font-size: 15px" type="text" disabled>
					</div>
					<label class="control-label col-sm-2 center" for="customerPhoneModify">修改客服電話:</label>
					<div class="col-sm-3">
						<input id="customerPhoneModify" class="form-control fang" style="font-size: 15px" type="text"  placeholder="修改客服電話">
					</div>
					<div class="col-sm-2">
						<button id="customerPhoneModifySure" class="btn btn-primary fang">修改</button>
					</div>
				</div>
			</div>
			<%--<div class="row" style="margin-top:10px">--%>
				<%--<div class="col-sm-12">--%>
					<%--<label class="control-label col-sm-2 center" for="customerPhone">跑马灯信息:</label>--%>
					<%--<div class="col-sm-3">--%>
						<%--<input id="message" class="form-control fang" style="font-size: 15px" type="text">--%>
					<%--</div>--%>
					<%--<div class="col-sm-2">--%>
						<%--<button id="sendmessage" class="btn btn-primary fang">发送</button>--%>
					<%--</div>--%>
				<%--</div>--%>
			<%--</div>--%>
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
<script type="text/javascript" src="${ctxStatic}/bootstrap-switch-master/dist/js/bootstrap-switch.js"></script>
<script type="text/javascript" src="${ctxStatic}/ChinaNumToEnglishNum/ChinaNumToEnglishNum.js"></script>
<script type="text/javascript" src="${ctxStatic}/project_js/customerservice.js"></script>
</body>
</html>
