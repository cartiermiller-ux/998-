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
	<link rel="stylesheet" href="${ctxStatic}/amazeui/zeroModal.css">
	<link rel="stylesheet" href="${ctxStatic}/bootstraptable/bootstrap-table.css">
	<link rel="stylesheet" href="${ctxStatic}/simpleAlert/css/simpleAlert.css">
	<link rel="stylesheet" href="${ctxStatic}/msgbox/msgbox.css">
	<link rel="stylesheet" href="${ctxStatic}/font-awesome-4.7.0/css/font-awesome.min.css">
	<link rel="stylesheet" href="${ctxStatic}/project_css/style.css">
	<link rel="stylesheet" href="${ctxStatic}/bootstrap-datetimepicker/bootstrap-datetimepicker.min.css">
</head>
<style>
	.market-updates {
		margin: 1.5em 0;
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
	.redpage{
		border:1px solid red;
	}
	.greenpage{
		border:1px solid green;
	}
	.left-position{
		float: left;
		margin-left: 45px;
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
	.inputElem {
		height:24px;
		border:1px solid #ddd;
		outline:none;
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

	.parentCls {margin:0;position:relative;}
	#fixval {position:absolute; left:0; display:none; border:1px solid #ddd; background:#fff; font-size:18px; font-weight:bold; color:#F60; padding:5px;box-sizing: content-box}
	.language-dis{
		display: none;
	}
</style>
<body>

<div class="panel panel-default" style="width: 100%;margin-left: 0;margin-top:0px;border-radius:0px;">
	<div class="panel-body"  style="margin-top: 0px;margin-bottom: 0px;background-color: #F8F9FA;">
		<div class="row">
			<div class="am-u-md-12 am-u-sm-12 row-mb">
				<div class="tpl-portlet">
					<div class="tpl-portlet-title" style="margin-bottom: 0px">
						<form id="formSearch" class="form-horizontal">
							<div class="form-group">
								<div class="col-sm-1" style="padding-top: 4px">
									<input type="text" class="form-control fang" id="userIdQuery" placeholder="用戶ID">
								</div>
								<div class="col-sm-2" style="padding-top: 4px">
									<a class='input-group date' id='datetimepicker1'>
										<input type='text' class="form-control fang" id='begindate'  placeholder="開始日期"/>
										<span class="input-group-addon fang">
										<span class="glyphicon glyphicon-calendar"></span>
										</span>
									</a>
								</div>
								<label class="control-label col-sm-2 CN" for="datetimepicker2" style="width: 50px">到:</label>
								<label class="control-label col-sm-2 EN" for="datetimepicker2" style="width: 50px">To:</label>
								<div class="col-sm-2" style="padding-top: 4px">
									<a class='input-group date' id='datetimepicker2'>
										<input type='text' class="form-control fang" id='enddate' placeholder="結束日期"/>
										<span class="input-group-addon fang">
									<span class="glyphicon glyphicon-calendar"></span>
									</span>
									</a>
								</div>

								<div class="col-sm-2" style="text-align:left;">
									<button id="query" type="button" style="margin-left:50px" class="btn btn-primary">查詢</button>
									<button id="reset" type="button" style="margin-left:50px" class="btn btn-primary">重置</button>
								</div>

								<div class="col-sm-1" style="text-align:left;">
									<shiro:hasPermission name="SupremeEvery:SupremeInfo:edit"><button id="createNew" type="button" style="margin-left:50px" class="btn btn-primary"><i class="fa fa-plus"></i> 新增代理</button></shiro:hasPermission>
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

<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModal">
	<div class="am-modal-dialog">
		<div class="am-modal-hd"><span class="CN">管理界面</span><span class="EN">Manage Page</span>
			<a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
		</div>
		<div class="am-modal-bd">
			<div class="row" style="width: 60%;margin:0 auto">
				<input id="NickNameShow" class="form-control fang" disabled type="text">
				<input id="useridShow" class="form-control fang mar" disabled type="text" >
				<input id="useridNeed" class="form-control fang mar" disabled type="text" style="display: none">
				<input id="totalCoinShow" class="form-control fang mar" disabled type="text">
				<input id="NetGameScoreShow" class="form-control fang mar" disabled type="text">
				<input id="backgroundNameNeed" class="form-control fang mar" disabled type="text" style="display: none">
				<input id="needid" class="form-control fang mar" disabled type="text" style="display: none">
				<input id="needBackName" class="form-control fang mar" disabled type="text" style="display: none">
				<input id="status" class="form-control fang mar" disabled type="text">
			</div>

			<div class="panel" style="background: #f0ebeb;">
				<div class="panel-body">
					<div class="row" style="margin-top:15px">
						<div class="form-group">
							<div class="col-sm-1">
							</div>
							<div class="col-sm-7">
								<input id="newNickName" class="form-control fang" type="text" placeholder="輸入靓号"/>
							</div>
							<div class="col-sm-3">
								<button id="modifyNickName" class="btn btn-warning">修改靓号</button>
							</div>
							<div class="col-sm-1">
							</div>
						</div>
					</div>
				</div>
			</div>

			<div class="panel" style="background: #f0ebeb;">
				<div class="panel-body">
					<div class="row" style="margin-top: 15px;">
						<div class="form-group">
							<div class="col-sm-1">
							</div>
							<div class="col-sm-10">
								<button id="initializePass" class="btn btn-primary" style="width: 100%">初始化代理後台登錄密碼</button>
							</div>
							<div class="col-sm-1">
							</div>
						</div>
					</div>
					<div class="row" style="margin-top:15px">
						<div class="form-group">
							<div class="col-sm-1">
							</div>

							<div class="col-sm-10">
								<button id="sendNo" class="btn btn-info hide" style="width: 100%">取消代理</button>
							</div>
							<div class="col-sm-1">
							</div>
						</div>
					</div>

					<div class="row" style="margin-top: 15px;" >
						<div class="form-group">
							<div class="col-sm-1">
							</div>
							<div class="col-sm-5">
								<button id="closedAccount" class="btn btn-danger" style="width: 100%">封号</button>
							</div>
							<div class="col-sm-5">
								<button id="openAccount" class="btn btn-success" style="width: 100%">解封</button>
							</div>
							<div class="col-sm-1">
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>

<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModal1">
	<div class="am-modal-dialog">
		<div class="am-modal-hd"><span class="CN">新增代理</span><span class="EN">Create Agent</span>
			<a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
		</div>
		<div class="am-modal-bd">
			<div class="row" style="margin-top:15px">
				<div class="form-group">
					<div class="col-sm-1">
					</div>
					<div class="col-sm-4">
						<input id="userId" class="form-control fang" type="text" placeholder="当前玩家ID" />
					</div>
					<div class="col-sm-4">
						<input id="userName" class="form-control fang" type="text" placeholder="玩家暱稱" disabled/>
					</div>
					<input id="userRight" class="form-control fang" type="text" style="display: none"/>
					<div class="col-sm-3">
					</div>
				</div>
			</div>

			<div class="row" style="margin-top:15px">
				<label class="control-label col-sm-3 CN" for="right">權限設置:</label>
				<label class="control-label col-sm-3 EN" for="right">Permission Settings:</label>
				<div id="right" class="col-sm-7">

				</div>
			</div>

			<div class="row" style="margin-top:15px">
				<div class="form-group">
					<div class="col-sm-1">
					</div>
					<div class="col-sm-7">
						<input id="userIdChangeNow" class="form-control fang" type="text" placeholder="新設靚號ID"  />
					</div>
					<div class="col-sm-3">
						<button id="setting" class="btn btn-info">新建代理</button>
					</div>
					<div class="col-sm-1">
					</div>
				</div>
			</div>
		</div>
	</div>
</div>

<div class="am-modal am-modal-no-btn" tabindex="-1" id="transferInfo">
	<div class="am-modal-dialog">
		<div  class="am-modal-bd">
			<div class="row" style="margin-left:0px;margin-right: 0px">
				<div class="left-position">
					<button id="createNewUser" class="btn" style="border-radius:0px;">
						<i class="fa fa-user-plus fa-lg"></i>新增用戶
					</button>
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
	<script type="text/javascript" src="${ctxStatic}/amazeui/lib/mustache.js"></script>
	<script type="text/javascript" src="${ctxStatic}/amazeui/zeroModal.js"></script>
	<script type="text/javascript" src="${ctxStatic}/bootstraptable/bootstrap-table.js"></script>
	<script type="text/javascript" src="${ctxStatic}/bootstraptable/locale/bootstrap-table-zh-CN.min.js"></script>
	<script type="text/javascript" src="${ctxStatic}/simpleAlert/js/simpleAlert.js"></script>
	<script type="text/javascript" src="${ctxStatic}/msgbox/msgbox.js"></script>
	<script type="text/javascript" src="${ctxStatic}/bootstrap-datetimepicker/moment-with-locales.js"></script>
	<script type="text/javascript" src="${ctxStatic}/bootstrap-datetimepicker/bootstrap-datetimepicker.min.js"></script>
	<script type="text/javascript" src="${ctxStatic}/bootstrap-datetimepicker/bootstrap-datetimepicker.zh-CN.js"></script>
	<script type="text/javascript" src="${ctxStatic}/ChinaNumToEnglishNum/ChinaNumToEnglishNum.js"></script>
	<script type="text/javascript" src="${ctxStatic}/project_js/supremeEvery.js?randomId=<%=Math.random()%>"></script>
</body>
</html>