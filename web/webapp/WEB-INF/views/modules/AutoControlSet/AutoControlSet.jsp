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
		border-radius: 6px;
		background: #ffffff;
		border:0px solid;
		color: #818183;
	}
	.title-label {
		float: left;
	}
	.control-type{
		width:85%;
		padding-left: 10%;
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
	.language-dis{
		display: none;
	}
</style>
<body>

<div class="panel panel-default" style="width: 100%;margin-left: 0;margin-top:0px;border-radius:0px;border: 0px solid">
	<div class="panel-body"  style="margin-top: 0px;margin-bottom: 0px;background-color: #F8F9FA ">
		<div class="row">
			<div class="am-u-md-12 am-u-sm-12 row-mb">
				<div class="tpl-portlet">
					<div class="tpl-portlet-title" style="margin-bottom: 0px">
						<form id="formSearch" class="form-horizontal">
							<div class="form-group">
								<div class="col-sm-4">
									<button id="createNew" type="button" class="btn btn-primary" style="width: 50%"  data-am-modal="{target: '#myModal1', closeViaDimmer: 0}"><i class="fa fa-plus"></i>  新增规则</button>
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
		<div class="am-modal-hd"><span class="CN">編輯界面</span><span class="EN">Editing Rule</span>
			<a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
		</div>
		<div class="am-modal-bd">
			<form class="am-form am-form-horizontal">
				<div class="am-form-group">
					<label class="am-radio-inline">
						<input id="IDSet" type="radio"  value="0" name="docInlineRadio" checked="checked"> 根據賬號設置
					</label>
					<label class="am-radio-inline">
						<input id="IPSet" type="radio" value="1" name="docInlineRadio" > 根據IP設置
					</label>
					<label class="am-radio-inline">
						<input id="MachineNumSet" type="radio" value="2" name="docInlineRadio"> 根據機器碼設置
					</label>
				</div>

				<div class="am-form-group control-type">
					<label class="title-label" for="ID">ID</label>
					<input type="text" class="" id="ID" placeholder="ID" disabled>
				</div>

				<div class="am-form-group control-type">
					<label class="title-label CN" for="SetRule">設置規則</label>
					<label class="title-label EN" for="SetRule">Setting Rules</label>
					<input type="text" class="" id="SetRule" placeholder="根據賬號設置: 如ttt">
				</div>


				<div class="am-form-group control-type">
					<label class="title-label CN" for="SetPro">作弊率</label>
					<label class="title-label EN" for="SetPro">Cheating Rate</label>
					</br>
					<span class="CN" style="font-size: 8px;color:gray">請輸入-1000--1000的整數</span>
					<span class="EN" style="font-size: 8px;color:gray">enter: -1000--1000 Integer</span>
					<input type="text" class="" id="SetPro" placeholder="輸入作弊率(整數)">
				</div>

				<div class="am-form-group control-type">
					<label class="title-label CN" for="SetNum">任務量</label>
					<label class="title-label EN" for="SetNum">Cheating Score</label>
					<input type="text" class="" id="SetNum" placeholder="任務量">
				</div>

				<div class="am-form-group control-type">
					<label class="title-label CN" for="remark">備註</label>
					<label class="title-label EN" for="remark">Remark</label>
					<textarea type="text" class="" id="remark" placeholder="備註"></textarea>
				</div>


				<div class="am-form-group">
					<div class="am-u-sm-10 am-u-sm-offset-3">
						<button id="modifyInfo" type="button" class="am-btn am-btn-primary">修改</button>
						<button id="deleteInfo" type="button" class="am-btn am-btn-danger">刪除</button>
					</div>
				</div>
			</form>
		</div>
	</div>
</div>

<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModal1">
	<div class="am-modal-dialog">
		<div class="am-modal-hd"><span class="CN">新增界面</span><span class="EN">Create Rule</span>
			<a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
		</div>
		<div class="am-modal-bd">
			<form class="am-form am-form-horizontal">
				<div class="am-form-group">
					<label class="am-radio-inline">
						<input id="IDSetCreate" type="radio"  value="0" name="InlineRadio" checked="checked"> 根據賬號設置
					</label>
					<label class="am-radio-inline">
						<input id="IPSetCreate" type="radio" value="1" name="InlineRadio" > 根據IP設置
					</label>
					<label class="am-radio-inline">
						<input id="MachineNumSetCreate" type="radio" value="2" name="InlineRadio"> 根據機器碼設置
					</label>
				</div>

				<div class="am-form-group control-type">
					<label class="title-label CN" for="SetRuleCreate">設置規則</label>
					<label class="title-label EN" for="SetRuleCreate">Setting Rules</label>
					<input type="text" class="" id="SetRuleCreate" placeholder="根據賬號設置: 如ttt">
				</div>

				<div class="am-form-group control-type">
					<label class="title-label CN" for="SetRulePro">作弊率</label>
					<label class="title-label EN" for="SetRulePro">Cheating Rate</label>
					</br>
					<span class="CN" style="font-size: 8px;color:gray">請輸入-1000--1000的整數</span>
					<span class="EN" style="font-size: 8px;color:gray">enter: -1000--1000 Integer</span>
					<input type="text" class="" id="SetRulePro" placeholder="作弊率(整數)">
				</div>

				<div class="am-form-group control-type">
					<label class="title-label CN" for="SetNum">任務量</label>
					<label class="title-label EN" for="SetNum">Cheating Score</label>
					<input type="text" class="" id="SetNumCreate" placeholder="任務量">
				</div>

				<div class="am-form-group control-type">
					<label class="title-label CN" for="remark">備註</label>
					<label class="title-label EN" for="remark">Remark</label>
					<textarea type="text" class="" id="remarkCreate" placeholder="備註"></textarea>
				</div>

				<div class="am-form-group">
					<div class="am-u-sm-10 am-u-sm-offset-3">
						<button id="createInfo" type="button" class="am-btn am-btn-primary">新增</button>
					</div>
				</div>
			</form>
		</div>
	</div>
</div>

<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModal3">
	<div class="am-modal-dialog">
		<div class="am-modal-hd"><span class="CN">控制詳情</span><span class="EN">Control Details</span>
			<a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
		</div>
		<div class="am-modal-bd">
			<table class="table table-bordered table-striped">
				<caption class="CN">生效玩家詳情</caption>
				<caption class="EN">Effective Player Details</caption>
				<thead>
				<tr id="tr_sty">
					<th class="CN">玩家ID</th>
					<th class="CN">玩家賬號</th>
					<th class="CN">玩家暱稱</th>
					<th class="CN">控制任務</th>
					<th class="EN">User ID</th>
					<th class="EN">Account</th>
					<th class="EN">Nick Name</th>
					<th class="EN">Control Task</th>
				</tr>
				</thead>
				<tbody id="mainBody">

				</tbody>
			</table>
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
	<script type="text/javascript" src="${ctxStatic}/project_js/autoControlSet.js?randomId=<%=Math.random()%>"></script>
</body>
</html>