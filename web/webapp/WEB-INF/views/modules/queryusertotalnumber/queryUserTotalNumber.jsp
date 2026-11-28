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
	<link rel="stylesheet" href="${ctxStatic}/amazeui/css/app.css">
	<link rel="stylesheet" href="${ctxStatic}/bootstraptable/bootstrap-table.css">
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

	.blue{
		border-radius: 15px;
		color: white;
		background: -webkit-linear-gradient(right, rgb(41,184,122),rgb(99,206,193)); /* Safari 5.1 - 6.0 */
		background: -o-linear-gradient(right, rgb(41,184,122),rgb(99,206,193)); /* Opera 11.1 - 12.0 */
		background: -moz-linear-gradient(right, rgb(41,184,122),rgb(99,206,193)); /* Firefox 3.6 - 15 */
		background: linear-gradient(to right, rgb(41,184,122),rgb(99,206,193)); /* 标准的语法（必须放在最後） */;
	}
	.red{
		border-radius: 15px;
		color: white;
		background: -webkit-linear-gradient(right, rgb(254,185,73),rgb(177,212,70)); /* Safari 5.1 - 6.0 */
		background: -o-linear-gradient(right,rgb(254,185,73),rgb(177,212,70)); /* Opera 11.1 - 12.0 */
		background: -moz-linear-gradient(right, rgb(254,185,73),rgb(177,212,70)); /* Firefox 3.6 - 15 */
		background: linear-gradient(to right, rgb(254,185,73),rgb(177,212,70)); /* 标准的语法（必须放在最後） */;
	}
	.green{
		border-radius: 15px;
		color: white;
		background: -webkit-linear-gradient(right,rgb(36,88,164), rgb(126,216,165)); /* Safari 5.1 - 6.0 */
		background: -o-linear-gradient(right,rgb(36,88,164), rgb(126,216,165)); /* Opera 11.1 - 12.0 */
		background: -moz-linear-gradient(right, rgb(36,88,164), rgb(126,216,165)); /* Firefox 3.6 - 15 */
		background: linear-gradient(to right, rgb(36,88,164), rgb(126,216,165)); /* 标准的语法（必须放在最後） */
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
	.language-dis{
		display: none;
	}

</style>
<body>
<div class="row" style="padding-top: 10px;margin-left: 0px;margin-right: 0px;">
	<div class="am-u-lg-4 am-u-md-6 am-u-sm-12">
		<div class="dashboard-stat blue">
			<div class="visual">
				<i class="am-icon-comments-o"></i>
			</div>
			<div class="details">
				<div id="registerNum" class="number"> ${total[0].TotalUserNumber} </div>
				<div class="desc CN"> 累計註冊用戶 </div>
				<div class="desc EN"> Cumulative Registered Users </div>
			</div>
		</div>
	</div>
	<div class="am-u-lg-4 am-u-md-6 am-u-sm-12">
		<div class="dashboard-stat red">
			<div class="visual">
				<i class="am-icon-bar-chart-o"></i>
			</div>
			<div class="details">
				<div id="sevenDays" class="number"> ${total[0].SenvenDayActiveUser} </div>
				<div class="desc CN"> 最近7日活躍用戶 </div>
				<div class="desc EN"> Active Players Last 7 Days </div>
			</div>
		</div>
	</div>
	<div class="am-u-lg-4 am-u-md-6 am-u-sm-12">
		<div class="dashboard-stat green">
			<div class="visual">
				<i class="am-icon-apple"></i>
			</div>
			<div class="details">
				<div id="onlineNum" class="number">  ${total[1].online} </div>
				<div class="desc CN"> 在線用戶 </div>
				<div class="desc EN"> Online Player </div>
			</div>
		</div>
	</div>
</div>
<div class="row" style="margin-left: 0px;margin-right: 0px;">
	<div class="am-u-md-12 am-u-sm-12 row-mb">
		<div class="tpl-portlet">
			<div class="tpl-scrollable">
				<%--<div class="number-stats">--%>
					<%--<div class="stat-number am-fl am-u-md-6">--%>
						<%--<div class="title am-text-right"> Total </div>--%>
						<%--<div class="number am-text-right am-text-warning"> 2460 </div>--%>
					<%--</div>--%>
					<%--<div class="stat-number am-fr am-u-md-6">--%>
						<%--<div class="title"> Total </div>--%>
						<%--<div class="number am-text-success"> 2460 </div>--%>
					<%--</div>--%>

				<%--</div>--%>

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
	<script type="text/javascript" src="${ctxStatic}/project_js/userTotalInfo.js"></script>
</body>
</html>
