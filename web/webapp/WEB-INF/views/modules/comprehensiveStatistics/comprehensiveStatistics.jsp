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
	body {
		position: relative;
		background: rgb(248, 249, 250);
		font-family: "Segoe UI","Lucida Grande",Helvetica,Arial,"Microsoft YaHei",FreeSans,Arimo,"Droid Sans","wenquanyi micro hei","Hiragino Sans GB","Hiragino Sans GB W3",FontAwesome,sans-serif;
		font-weight: 400;
		line-height: 1.6;
		color: #333;
		font-size: 1.6rem;
	}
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
	.padder-v {
		padding-top: 15px;
		padding-bottom: 15px;
	}
	.text-info {
		color: white;
	}
	.gray-bg {
		background-color: rgb(248, 249, 250);
	}
	.wrapper-content {
		padding: 20px;
	}
	.item {
		position: relative;
	}
	.text-muted {
		color: white;
	}
	.bg-info {
		border-radius: 15px;
		color: white;
		background: -webkit-linear-gradient(right, rgb(41,184,122),rgb(99,206,193)); /* Safari 5.1 - 6.0 */
		background: -o-linear-gradient(right, rgb(41,184,122),rgb(99,206,193)); /* Opera 11.1 - 12.0 */
		background: -moz-linear-gradient(right, rgb(41,184,122),rgb(99,206,193)); /* Firefox 3.6 - 15 */
		background: linear-gradient(to right, rgb(41,184,122),rgb(99,206,193)); /* 标准的语法（必须放在最後） */;
	}
	.bg-primary {
		border-radius: 15px;
		color: white;
		background: -webkit-linear-gradient(right, rgb(254,185,73),rgb(177,212,70)); /* Safari 5.1 - 6.0 */
		background: -o-linear-gradient(right,rgb(254,185,73),rgb(177,212,70)); /* Opera 11.1 - 12.0 */
		background: -moz-linear-gradient(right, rgb(254,185,73),rgb(177,212,70)); /* Firefox 3.6 - 15 */
		background: linear-gradient(to right, rgb(254,185,73),rgb(177,212,70)); /* 标准的语法（必须放在最後） */;
	}
	.ibox-content {
		background-color: rgb(254, 254, 254);
		color: inherit;
		padding: 15px 20px 20px 20px;
		border-color: #e7eaec;
		-webkit-border-image: none;
		-o-border-image: none;
		border-image: none;
		border-style: solid solid none;
		border-width: 1px 0px;
	}
	.ibox-title {
		height: 41px;
		border-color: #edf1f2;
		background-color: #f6f8f8;
		color: #333;
		font-weight: 700;
		border-radius: 2px 2px 0 0;
		padding: 15px 15px 3px 15px;
		border-bottom: 1px solid transparent;
		display: block;
		clear: both;
	}
	.m-r-sm {
		margin-right: 10px;
	}
	.bg-new{
		border-radius: 15px;
		color: white;
		background: -webkit-linear-gradient(right,rgb(36,88,164), rgb(126,216,165)); /* Safari 5.1 - 6.0 */
		background: -o-linear-gradient(right,rgb(36,88,164), rgb(126,216,165)); /* Opera 11.1 - 12.0 */
		background: -moz-linear-gradient(right, rgb(36,88,164), rgb(126,216,165)); /* Firefox 3.6 - 15 */
		background: linear-gradient(to right, rgb(36,88,164), rgb(126,216,165)); /* 标准的语法（必须放在最後） */
	}
	.bg-online{
		border-radius: 15px;
		color: white;
		background: -webkit-linear-gradient(right,rgb(218,84,46), rgb(223,158,65)); /* Safari 5.1 - 6.0 */
		background: -o-linear-gradient(right,rgb(218,84,46), rgb(223,158,65)); /* Opera 11.1 - 12.0 */
		background: -moz-linear-gradient(right, rgb(218,84,46), rgb(223,158,65)); /* Firefox 3.6 - 15 */
		background: linear-gradient(to right, rgb(218,84,46), rgb(223,158,65)); /* 标准的语法（必须放在最後） */
	}

	.panel{
	 border: 0px solid
}

	.float-e-margins{box-shadow:0px 0px  3px 3px #e8e8e8;}
	.language-dis{
		display: none;
	}
</style>
<body class="gray-bg" style="overflow:scroll;">
<div class="wrapper-content">
	<div class="row">
		<div class="col-xs-4">
			<div class="row row-sm text-center">
				<div class="col-xs-6">
					<div class="panel padder-v item bg-new">
						<div id="newuser" class="h1 text-info font-thin h1"></div>
						<span class="text-muted text-xs CN">今日新增玩家</span>
						<span class="text-muted text-xs EN">New Players Today</span>
						<div class="top text-right w-full">
							<i class="fa fa-caret-down text-warning m-r-sm"></i>
						</div>
					</div>
				</div>
				<div class="col-xs-6">
					<div class="panel padder-v item bg-info">
						<div id="efficacyUsers" class="h1 text-fff font-thin h1" style="color: white;" ></div>
						<span class="text-muted text-xs CN">今日登錄玩家</span>
						<span class="text-muted text-xs EN">Today Login Player </span>
						<div class="top text-right w-full">
							<i class="fa fa-caret-down text-warning m-r-sm"></i>
						</div>
					</div>
				</div>
				<div class="col-xs-6">
					<div class="panel padder-v item bg-primary">
						<div id="sevenDay" class="h1 text-fff font-thin h1"></div>
						<span  class="text-muted text-xs CN">最近7日活躍玩家</span>
						<span  class="text-muted text-xs EN">Active Players Last 7 Days</span>
						<div class="top text-right w-full">
							<i class="fa fa-caret-down text-warning m-r-sm"></i>
						</div>
					</div>
				</div>
				<div class="col-xs-6">
					<div class="panel padder-v item bg-online">
						<div id="onlineUser" class="font-thin h1"></div>
						<span  class="text-muted text-xs CN">在線用戶</span>
						<span  class="text-muted text-xs EN">Online Player</span>
						<div class="top text-right">
							<i class="fa fa-caret-down text-warning m-r-sm"></i>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="col-xs-8">
			<div class="ibox float-e-margins">
				<div class="ibox-title" style="border-bottom:none;background:#9579b3;">
					<P style="color: white;margin: -5px 0 1.6rem 0;" class="CN">近期玩家走勢圖</P>
					<P style="color: white;margin: -5px 0 1.6rem 0;" class="EN">Recent Player Chart</P>
				</div>
				<div class="ibox-content" style="border-top:none;">
					<div id="flot-line-chart-moving" style="height: 245px; padding: 0px; position: relative;"></div>
				</div>
			</div>
		</div>
	</div>

	<div class="row">
		<div class="col-xs-8" style="padding-right:0;">
			<div class="ibox float-e-margins" style="width: 98%">
				<div class="ibox-title" style="border-bottom:none;background:#9579b3;">
					<P style="color: white;margin: -5px 0 1.6rem 0;" class="CN">登录用戶</P>
					<P style="color: white;margin: -5px 0 1.6rem 0;" CLASS="EN">Login User</P>
				</div>
				<div class="ibox-content" style="border-top:none;">
					<div id="newUserMb" style="height: 217px; padding: 0px; position: relative;">

					</div>
				</div>
			</div>
		</div>
		<div class="col-xs-4" style="padding-left:0;">
			<div class="ibox float-e-margins" >
				<div class="ibox-content" style="border-top:none;background-color:#fefefe;">
					<div id="newUserCompare" style="height: 258px; padding: 0px; position: relative;">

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
<script type="text/javascript" src="${ctxStatic}/bootstrap-switch-master/dist/js/bootstrap-switch.js"></script>
<script type="text/javascript" src="${ctxStatic}/echarts/echarts.common.min.js"></script>
<script type="text/javascript" src="${ctxStatic}/project_js/comprehensiveStatistics.js?randomId=<%=Math.random()%>"></script>
</body>
</html>
