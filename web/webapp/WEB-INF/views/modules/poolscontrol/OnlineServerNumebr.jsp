<%@ page contentType="text/html;charset=UTF-8" %>
<%@ include file="/WEB-INF/views/include/taglib.jsp"%>
<html>
<head>
	<title>水池管理</title>
	<%--<meta name="decorator" content="default"/>--%>
	<link rel="stylesheet" href="${ctxStatic}/bootstrap-3/css/bootstrap.min.css">
	<link rel="stylesheet" href="${ctxStatic}/amazeui/css/amazeui.min.css">
	<link rel="stylesheet" href="${ctxStatic}/amazeui/css/admin.css">
	<link rel="stylesheet" href="${ctxStatic}/amazeui/css/app.css">
	<link rel="stylesheet" href="${ctxStatic}/simpleAlert/css/simpleAlert.css">
	<link rel="stylesheet" href="${ctxStatic}/msgbox/msgbox.css">
	<link rel="stylesheet" href="${ctxStatic}/bootstrap-datetimepicker/bootstrap-datetimepicker.min.css">
</head>
<style>
	.col-xs-2 div{
		height: 200px;
		width: 300px;
		margin-top:100px;
	}
	.am-u-sm-4{
		margin-top:20px;
	}
	.am-u-sm-4 div{
		height: 300px;
		width: 600px;
		margin-top:100px;
	}
	.left{
		margin-left: 0px;
	}
	.top{
		margin-top: 15px;
		border-radius:0px;
		disabled:true
	}
	.topp{
		margin-top: 80px;
		border-radius:0px;
	}
	.button-width{
		width:100%;
	}
	.btn{
		border-radius: 6px;
	}
	.form-control{
		border-radius: 6px;
	}

	#changeType, .fang{
		border-radius: 6px;
		background: #ffffff;
		border:0px solid;
		color: #818183;
	}
	.mar{
		margin-top:6px
	}
	#tr_sty th{
		font-family: "Arial","Microsoft YaHei","黑体","宋体",sans-serif;
		font-size: 15px;
	}
	body {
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
	}
	.modal-content{
		background-color: #F8F9FA;
	}
	.modal-footer,.modal-header{
		border-top: 0px solid #e5e5e5;
		border-bottom: 0px solid #e5e5e5;
	}
	.panel{
		border: 0px solid transparent;
		background-color: #F8F9FA;
	}
	.btn-primary{
		background: #9579b3;
		border-color:#9579b3
	}
</style>
<body>
	<div class="row" style="margin-left: 5px;margin-top: 5px">
		<div class="col-sm-2">
			<label>遊戲分類: </label>
			<select id="changeType" class="form-control" style="margin-top: 3px;">
				<option value="daLaoTianGong2">宾果捕鱼</option>
				<option value="cowGame">百人牛牛</option>
				<%--<option value="carGame">奔驰宝马</option>--%>
				<%--<option value="game30">百家乐</option>--%>
				<option value="lHDB">连环夺宝</option>
				<option value="twentyOne">21点</option>
				<option value="fourCow">四人牛牛</option>
				<%--<option value="waterBattle">水浒传</option>--%>
				<option value="NineLaBa">九线拉霸</option>
				<option value="DragonTiger">龙盘虎踞</option>
				<option value="KingFruitMachine">财神水果机</option>
				<option value="animalsGame">飞禽走兽</option>
				<option value="PUBG">刺激战场</option>
				<option value="LOL">英雄联盟</option>
				<option value="Fruit777">水果777</option>
				<option value="MaryFruitMachine">玛丽水果机</option>
			</select>
		</div>
		<div class="col-sm-2" style="padding-top: 4px">
			<label>日期查詢: </label>
			<a class='input-group date' id='datetimepicker1'>
				<input type='text' class="form-control fang" id='begindate'  placeholder="日期查詢"/>
				<span class="input-group-addon fang">
				<span class="glyphicon glyphicon-calendar"></span>
				</span>
			</a>
		</div>

		<div class="col-sm-3" style="text-align:left;margin-top: 32px;">
			<button id="query" type="button" style="margin-left:50px" class="btn btn-primary">查詢</button>
			<button id="reset" type="button" style="margin-left:50px" class="btn btn-primary">重置</button>
		</div>
	</div>
	<div class="am-container" style="margin-left: 5px;margin-top: 5px">

	</div>
	<!--网格行限制宽度-->
	<div id="daLaoTianGong2" class="am-g am-g-fixed am-g-hide " style="margin-top: 25px">
		<div class="am-u-sm-4">
			<div id="top2" style="margin-top:0px"></div>
			<button id="topbtn2" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput2" class="am-u-sm-2">
			<input id="topPool2" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool2" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool2" type="text" class="form-control left top"style="background: #ffffff">
		</div>

		<div class="am-u-sm-4">
			<div id="top3" style="margin-top:0px">
			</div>
			<button id="topbtn3" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput3" class="am-u-sm-2">
			<input id="topPool3" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool3" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool3" type="text" class="form-control left top" style="background: #ffffff">
		</div>
		<div class="am-u-sm-4">
			<div id="top4" style="margin-top:0px"></div>
			<button id="topbtn4" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput4" class="am-u-sm-2">
			<input id="topPool4" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool4" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool4" type="text" class="form-control left top" style="background: #ffffff">
		</div>
		<div class="am-u-sm-4">
			<div id="top411" style="margin-top:0px"></div>
			<button id="topbtn411" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput411" class="am-u-sm-2">
			<input id="topPool411" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool411" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool411" type="text" class="form-control left top" style="background: #ffffff">
		</div>
		<div class="am-u-sm-4">
			<div id="top422" style="margin-top:0px"></div>
			<button id="topbtn422" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput422" class="am-u-sm-2">
			<input id="topPool422" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool422" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool422" type="text" class="form-control left top" style="background: #ffffff">
		</div>
		<div class="am-u-sm-4">
		</div>
		<div class="am-u-sm-2">
		</div>
	</div>

	<div id="liKuiPiYu" class="am-g am-g-fixed am-g-hide hide" style="margin-top: 25px">
		<div class="am-u-sm-4">
			<div id="top5" style="margin-top:0px">
			</div>
			<button id="topbtn5" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput5" class="am-u-sm-2">
			<input id="topPool5" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool5" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool5" type="text" class="form-control left top" style="background: #ffffff">
		</div>
		<div class="am-u-sm-4">
			<div id="top6" style="margin-top:0px"></div>
			<button id="topbtn6" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput6" class="am-u-sm-2">
			<input id="topPool6" type="text" class="form-control left topp"style="background: #ffffff">
			<input id="taxPool6" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool6" type="text" class="form-control left top" style="background: #ffffff">
		</div>

		<div class="am-u-sm-4">
			<div id="top7" style="margin-top:0px">
			</div>
			<button id="topbtn7" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput7" class="am-u-sm-2">
			<input id="topPool7" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool7" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool7" type="text" class="form-control left top" style="background: #ffffff">
		</div>
		<div class="am-u-sm-4">
			<div id="top8" style="margin-top:0px"></div>
			<button id="topbtn8" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput8" class="am-u-sm-2">
			<input id="topPool8" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool8" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool8" type="text" class="form-control left top" style="background: #ffffff">
		</div>
		<div class="am-u-sm-4">
			<div id="top811" style="margin-top:0px"></div>
			<button id="topbtn811" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput811" class="am-u-sm-2">
			<input id="topPool811" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool811" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool811" type="text" class="form-control left top" style="background: #ffffff">
		</div>
		<div class="am-u-sm-4">
			<div id="top822" style="margin-top:0px"></div>
			<button id="topbtn822" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput822" class="am-u-sm-2">
			<input id="topPool822" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool822" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool822" type="text" class="form-control left top" style="background: #ffffff">
		</div>
	</div>


	<div id="carGame" class="am-g am-g-fixed am-g-hide hide" style="margin-top: 25px">
		<div class="am-u-sm-4">
			<div id="top16" style="margin-top:0px"></div>
			<button id="topbtn16" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput16" class="am-u-sm-2" style="float:left">
			<input id="topPool16" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool16" type="text" class="form-control left top"  style="background: #ffffff">
			<input id="waterPool16" type="text" class="form-control left top" style="background: #ffffff">
		</div>
	</div>

	<div id="game30" class="am-g am-g-fixed am-g-hide hide" style="margin-top: 25px">
		<div class="am-u-sm-4">
			<div id="top20" style="margin-top:0px"></div>
			<button id="topbtn20" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput20" class="am-u-sm-2" style="float:left">
			<input id="topPool20" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool20" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool20" type="text" class="form-control left top" style="background: #ffffff">
		</div>
	</div>

	<div id="animalsGame" class="am-g am-g-fixed am-g-hide hide" style="margin-top: 25px">
		<div class="am-u-sm-4">
			<div id="top24" style="margin-top:0px"></div>
			<button id="topbtn24" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput24" class="am-u-sm-2" style="float:left">
			<input id="topPool24" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool24" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool24" type="text" class="form-control left top" style="background: #ffffff">
		</div>
	</div>

	<div id="lHDB" class="am-g am-g-fixed am-g-hide hide" style="margin-top: 25px">
		<div class="am-u-sm-4">
			<div id="top26" style="margin-top:0px"></div>
			<button id="topbtn26" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput26" class="am-u-sm-2">
			<input id="topPool26" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool26" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool26" type="text" class="form-control left top" style="background: #ffffff">
		</div>

		<div class="am-u-sm-4">
			<div id="top27" style="margin-top:0px">
			</div>
			<button id="topbtn27" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput27" class="am-u-sm-2">
			<input id="topPool27" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool27" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool27" type="text" class="form-control left top" style="background: #ffffff">
		</div>
		<div class="am-u-sm-4">
			<div id="top28" style="margin-top:0px"></div>
			<button id="topbtn28" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput28" class="am-u-sm-2">
			<input id="topPool28" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool28" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool28" type="text" class="form-control left top" style="background: #ffffff">
		</div>
		<div class="am-u-sm-4">
		</div>
		<div class="am-u-sm-2">
		</div>
	</div>

	<div id="Fruit777" class="am-g am-g-fixed am-g-hide hide" style="margin-top: 25px">
		<div class="am-u-sm-4">
			<div id="top30" style="margin-top:0px"></div>
			<button id="topbtn30" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput30" class="am-u-sm-2">
			<input id="topPool30" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool30" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool30" type="text" class="form-control left top" style="background: #ffffff">
		</div>

		<div class="am-u-sm-4">
			<div id="top31" style="margin-top:0px">
			</div>
			<button id="topbtn31" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput31" class="am-u-sm-2">
			<input id="topPool31" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool31" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool31" type="text" class="form-control left top" style="background: #ffffff">
		</div>
		<div class="am-u-sm-4">
			<div id="top32" style="margin-top:0px"></div>
			<button id="topbtn32" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput32" class="am-u-sm-2">
			<input id="topPool32" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool32" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool32" type="text" class="form-control left top" style="background: #ffffff">
		</div>

		<div class="am-u-sm-4">
			<div id="top33" style="margin-top:0px"></div>
			<button id="topbtn33" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput33" class="am-u-sm-2">
			<input id="topPool33" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool33" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool33" type="text" class="form-control left top" style="background: #ffffff">
		</div>
		<div class="am-u-sm-4">
		</div>
		<div class="am-u-sm-2">
		</div>
	</div>


	<div id="superLaba" class="am-g am-g-fixed am-g-hide hide" style="margin-top: 25px">
		<div class="am-u-sm-4">
			<div id="top35" style="margin-top:0px">
			</div>
			<button id="topbtn35" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput35" class="am-u-sm-2">
			<input id="topPool35" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool35" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool35" type="text" class="form-control left top" style="background: #ffffff">
		</div>
		<div class="am-u-sm-4">
			<div id="top36" style="margin-top:0px"></div>
			<button id="topbtn36" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput36" class="am-u-sm-2">
			<input id="topPool36" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool36" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool36" type="text" class="form-control left top" style="background: #ffffff">
		</div>

		<div class="am-u-sm-4">
			<div id="top37" style="margin-top:0px">
			</div>
			<button id="topbtn37" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput37" class="am-u-sm-2">
			<input id="topPool37" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool37" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool37" type="text" class="form-control left top" style="background: #ffffff">
		</div>
		<div class="am-u-sm-4">
			<div id="top38" style="margin-top:0px"></div>
			<button id="topbtn38" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput38" class="am-u-sm-2">
			<input id="topPool38" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool38" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool38" type="text" class="form-control left top" style="background: #ffffff">
		</div>
	</div>

	<div id="muchMoney" class="am-g am-g-fixed am-g-hide hide" style="margin-top: 25px">
		<div class="am-u-sm-4">
			<div id="top39" style="margin-top:0px">
			</div>
			<button id="topbtn39" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput39" class="am-u-sm-2">
			<input id="topPool39" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool39" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool39" type="text" class="form-control left top" style="background: #ffffff">
		</div>
		<div class="am-u-sm-4">
			<div id="top40" style="margin-top:0px"></div>
			<button id="topbtn40" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput40" class="am-u-sm-2">
			<input id="topPool40" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool40" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool40" type="text" class="form-control left top" style="background: #ffffff">
		</div>

		<div class="am-u-sm-4">
			<div id="top41" style="margin-top:0px">
			</div>
			<button id="topbtn41" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput41" class="am-u-sm-2">
			<input id="topPool41" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool41" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool41" type="text" class="form-control left top" style="background: #ffffff">
		</div>
		<div class="am-u-sm-4">
			<div id="top42" style="margin-top:0px"></div>
			<button id="topbtn42" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput42" class="am-u-sm-2">
			<input id="topPool42" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool42" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool42" type="text" class="form-control left top" style="background: #ffffff">
		</div>
	</div>

	<div id="fourFestival" class="am-g am-g-fixed am-g-hide hide" style="margin-top: 25px">
		<div class="am-u-sm-4">
			<div id="top43" style="margin-top:0px">
			</div>
			<button id="topbtn43" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput43" class="am-u-sm-2">
			<input id="topPool43" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool43" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool43" type="text" class="form-control left top" style="background: #ffffff">
		</div>
		<div class="am-u-sm-4">
			<div id="top44" style="margin-top:0px"></div>
			<button id="topbtn44" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput44" class="am-u-sm-2">
			<input id="topPool44" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool44" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool44" type="text" class="form-control left top" style="background: #ffffff">
		</div>

		<div class="am-u-sm-4">
			<div id="top45" style="margin-top:0px">
			</div>
			<button id="topbtn45" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput45" class="am-u-sm-2">
			<input id="topPool45" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool45" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool45" type="text" class="form-control left top" style="background: #ffffff">
		</div>
		<div class="am-u-sm-4">
			<div id="top46" style="margin-top:0px"></div>
			<button id="topbtn46" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput46" class="am-u-sm-2">
			<input id="topPool46" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool46" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool46" type="text" class="form-control left top" style="background: #ffffff">
		</div>
	</div>

	<div id="cowGame" class="am-g am-g-fixed am-g-hide hide" style="margin-top: 25px">
		<div class="am-u-sm-4">
			<div id="top47" style="margin-top:0px"></div>
			<button id="topbtn47" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput47" class="am-u-sm-2" style="float: left">
			<input id="topPool47" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool47" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool47" type="text" class="form-control left top" style="background: #ffffff">
		</div>
	</div>

	<div id="goldenFlower" class="am-g am-g-fixed am-g-hide hide" style="margin-top: 25px">
		<div class="am-u-sm-4">
			<div id="top48" style="margin-top:0px">
			</div>
			<button id="topbtn48" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput48" class="am-u-sm-2">
			<input id="topPool48" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool48" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool48" type="text" class="form-control left top" style="background: #ffffff">
		</div>
		<div class="am-u-sm-4">
			<div id="top49" style="margin-top:0px"></div>
			<button id="topbtn49" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput49" class="am-u-sm-2">
			<input id="topPool49" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool49" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool49" type="text" class="form-control left top" style="background: #ffffff">
		</div>

		<div class="am-u-sm-4">
			<div id="top50" style="margin-top:0px">
			</div>
			<button id="topbtn50" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput50" class="am-u-sm-2">
			<input id="topPool50" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool50" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool50" type="text" class="form-control left top" style="background: #ffffff">
		</div>
		<div class="am-u-sm-4">
			<div id="top51" style="margin-top:0px"></div>
			<button id="topbtn51" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput51" class="am-u-sm-2">
			<input id="topPool51" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool51" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool51" type="text" class="form-control left top" style="background: #ffffff">
		</div>
	</div>
	<div id="twentyOne" class="am-g am-g-fixed am-g-hide hide" style="margin-top: 25px">
		<div class="am-u-sm-4">
			<div id="top53" style="margin-top:0px"></div>
			<button id="topbtn53" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput53" class="am-u-sm-2">
			<input id="topPool53" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool53" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool53" type="text" class="form-control left top" style="background: #ffffff">
		</div>

		<div class="am-u-sm-4">
			<div id="top54" style="margin-top:0px">
			</div>
			<button id="topbtn54" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput54" class="am-u-sm-2">
			<input id="topPool54" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool54" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool54" type="text" class="form-control left top" style="background: #ffffff">
		</div>
		<div class="am-u-sm-4">
			<div id="top55" style="margin-top:0px"></div>
			<button id="topbtn55" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput55" class="am-u-sm-2">
			<input id="topPool55" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool55" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool55" type="text" class="form-control left top" style="background: #ffffff">
		</div>
		<div class="am-u-sm-4">
		</div>
		<div class="am-u-sm-2">
		</div>
	</div>
	<div id="fourCow" class="am-g am-g-fixed am-g-hide hide" style="margin-top: 25px">
		<div class="am-u-sm-4">
			<div id="top57" style="margin-top:0px"></div>
			<button id="topbtn57" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput57" class="am-u-sm-2">
			<input id="topPool57" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool57" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool57" type="text" class="form-control left top" style="background: #ffffff">
		</div>

		<div class="am-u-sm-4">
			<div id="top58" style="margin-top:0px"></div>
			<button id="topbtn58" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput58" class="am-u-sm-2">
			<input id="topPool58" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool58" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool58" type="text" class="form-control left top" style="background: #ffffff">
		</div>

		<div class="am-u-sm-4">
			<div id="top59" style="margin-top:0px"></div>
			<button id="topbtn59" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput59" class="am-u-sm-2">
			<input id="topPool59" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool59" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool59" type="text" class="form-control left top" style="background: #ffffff">
		</div>
		<div class="am-u-sm-4">
		</div>
		<div class="am-u-sm-2">
		</div>
	</div>

	<div id="HongLouMeng" class="am-g am-g-fixed am-g-hide hide" style="margin-top: 25px">
		<div class="am-u-sm-4">
			<div id="top60" style="margin-top:0px">
			</div>
			<button id="topbtn60" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput60" class="am-u-sm-2">
			<input id="topPool60" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool60" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool60" type="text" class="form-control left top" style="background: #ffffff">
		</div>
		<div class="am-u-sm-4">
			<div id="top61" style="margin-top:0px"></div>
			<button id="topbtn61" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput61" class="am-u-sm-2">
			<input id="topPool61" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool61" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool61" type="text" class="form-control left top" style="background: #ffffff">
		</div>

		<div class="am-u-sm-4">
			<div id="top62" style="margin-top:0px"></div>
			<button id="topbtn62" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput62" class="am-u-sm-2">
			<input id="topPool62" type="text" class="form-control left topp" style="background: #ffffff" >
			<input id="taxPool62" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool62" type="text" class="form-control left top" style="background: #ffffff" >
		</div>

		<div class="am-u-sm-4">
			<div id="top63" style="margin-top:0px"></div>
			<button id="topbtn63" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput63" class="am-u-sm-2">
			<input id="topPool63" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool63" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool63" type="text" class="form-control left top" style="background: #ffffff">
		</div>
	</div>

	<div id="DragonTiger" class="am-g am-g-fixed am-g-hide hide" style="margin-top: 25px">
		<div class="am-u-sm-4">
			<div id="top65" style="margin-top:0px"></div>
			<button id="topbtn65" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput65" class="am-u-sm-2">
			<input id="topPool65" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool65" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool65" type="text" class="form-control left top" style="background: #ffffff">
		</div>

		<div class="am-u-sm-4">
			<div id="top66" style="margin-top:0px"></div>
			<button id="topbtn66" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput66" class="am-u-sm-2">
			<input id="topPool66" type="text" class="form-control left topp" style="background: #ffffff" >
			<input id="taxPool66" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool66" type="text" class="form-control left top" style="background: #ffffff" >
		</div>

		<div class="am-u-sm-4">
			<div id="top67" style="margin-top:0px"></div>
			<button id="topbtn67" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput67" class="am-u-sm-2">
			<input id="topPool67" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool67" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool67" type="text" class="form-control left top" style="background: #ffffff">
		</div>

		<%--<div class="am-u-sm-4">--%>
			<%--<div id="top68" style="margin-top:0px"></div>--%>
			<%--<button id="topbtn68" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>--%>
		<%--</div>--%>
		<%--<div id="topInput68" class="am-u-sm-2">--%>
			<%--<input id="topPool68" type="text" class="form-control left topp" style="background: #ffffff">--%>
			<%--<input id="taxPool68" type="text" class="form-control left top" style="background: #ffffff">--%>
			<%--<input id="waterPool68" type="text" class="form-control left top" style="background: #ffffff">--%>
		<%--</div>--%>

		<div class="am-u-sm-4">
		</div>
		<div class="am-u-sm-2">
		</div>
	</div>

	<div id="NineLaBa" class="am-g am-g-fixed am-g-hide hide" style="margin-top: 25px">
		<div class="am-u-sm-4">
			<div id="top71" style="margin-top:0px"></div>
			<button id="topbtn71" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput71" class="am-u-sm-2">
			<input id="topPool71" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool71" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool71" type="text" class="form-control left top" style="background: #ffffff">
		</div>

		<div class="am-u-sm-4">
			<div id="top72" style="margin-top:0px"></div>
			<button id="topbtn72" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput72" class="am-u-sm-2">
			<input id="topPool72" type="text" class="form-control left topp" style="background: #ffffff" >
			<input id="taxPool72" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool72" type="text" class="form-control left top" style="background: #ffffff" >
		</div>

		<div class="am-u-sm-4">
			<div id="top73" style="margin-top:0px"></div>
			<button id="topbtn73" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput73" class="am-u-sm-2">
			<input id="topPool73" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool73" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool73" type="text" class="form-control left top" style="background: #ffffff">
		</div>

		<div class="am-u-sm-4">
			<div id="top734" style="margin-top:0px"></div>
			<button id="topbtn734" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput734" class="am-u-sm-2">
			<input id="topPool734" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool734" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool734" type="text" class="form-control left top" style="background: #ffffff">
		</div>
	</div>

	<div id="KingFruitMachine" class="am-g am-g-fixed am-g-hide hide" style="margin-top: 25px">
		<div class="am-u-sm-4">
			<div id="top75" style="margin-top:0px"></div>
			<button id="topbtn75" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput75" class="am-u-sm-2">
			<input id="topPool75" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool75" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool75" type="text" class="form-control left top" style="background: #ffffff">
		</div>

		<div class="am-u-sm-4">
			<div id="top76" style="margin-top:0px"></div>
			<button id="topbtn76" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput76" class="am-u-sm-2">
			<input id="topPool76" type="text" class="form-control left topp" style="background: #ffffff" >
			<input id="taxPool76" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool76" type="text" class="form-control left top" style="background: #ffffff" >
		</div>

		<div class="am-u-sm-4">
			<div id="top77" style="margin-top:0px"></div>
			<button id="topbtn77" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput77" class="am-u-sm-2">
			<input id="topPool77" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool77" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool77" type="text" class="form-control left top" style="background: #ffffff">
		</div>

		<%--<div class="am-u-sm-4">--%>
			<%--<div id="top78" style="margin-top:0px"></div>--%>
			<%--<button id="topbtn78" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>--%>
		<%--</div>--%>
		<%--<div id="topInput78" class="am-u-sm-2">--%>
			<%--<input id="topPool78" type="text" class="form-control left topp" style="background: #ffffff">--%>
			<%--<input id="taxPool78" type="text" class="form-control left top" style="background: #ffffff">--%>
			<%--<input id="waterPool78" type="text" class="form-control left top" style="background: #ffffff">--%>
		<%--</div>--%>
		<div class="am-u-sm-4">
		</div>
		<div class="am-u-sm-2">
		</div>
	</div>

	<div id="PUBG" class="am-g am-g-fixed am-g-hide hide" style="margin-top: 25px">
		<div class="am-u-sm-4">
			<div id="top79" style="margin-top:0px"></div>
			<button id="topbtn79" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput79" class="am-u-sm-2">
			<input id="topPool79" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool79" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool79" type="text" class="form-control left top" style="background: #ffffff">
		</div>

		<div class="am-u-sm-4">
			<div id="top80" style="margin-top:0px"></div>
			<button id="topbtn80" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput80" class="am-u-sm-2">
			<input id="topPool80" type="text" class="form-control left topp" style="background: #ffffff" >
			<input id="taxPool80" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool80" type="text" class="form-control left top" style="background: #ffffff" >
		</div>

		<div class="am-u-sm-4">
			<div id="top81" style="margin-top:0px"></div>
			<button id="topbtn81" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput81" class="am-u-sm-2">
			<input id="topPool81" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool81" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool81" type="text" class="form-control left top" style="background: #ffffff">
		</div>

		<div class="am-u-sm-4">
			<%--<div id="top814" style="margin-top:0px"></div>--%>
			<%--<button id="topbtn814" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>--%>
		</div>
		<div id="topInput814" class="am-u-sm-2">
			<%--<input id="topPool814" type="text" class="form-control left topp" style="background: #ffffff">--%>
			<%--<input id="taxPool814" type="text" class="form-control left top" style="background: #ffffff">--%>
			<%--<input id="waterPool814" type="text" class="form-control left top" style="background: #ffffff">--%>
		</div>
	</div>

	<div id="LOL" class="am-g am-g-fixed am-g-hide hide" style="margin-top: 25px">
		<div class="am-u-sm-4">
			<div id="top82" style="margin-top:0px"></div>
			<button id="topbtn82" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput82" class="am-u-sm-2">
			<input id="topPool82" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool82" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool82" type="text" class="form-control left top" style="background: #ffffff">
		</div>

		<div class="am-u-sm-4">
			<div id="top83" style="margin-top:0px"></div>
			<button id="topbtn83" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput83" class="am-u-sm-2">
			<input id="topPool83" type="text" class="form-control left topp" style="background: #ffffff" >
			<input id="taxPool83" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool83" type="text" class="form-control left top" style="background: #ffffff" >
		</div>

		<div class="am-u-sm-4">
			<div id="top84" style="margin-top:0px"></div>
			<button id="topbtn84" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput84" class="am-u-sm-2">
			<input id="topPool84" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool84" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool84" type="text" class="form-control left top" style="background: #ffffff">
		</div>

		<div class="am-u-sm-4">
			<%--<div id="top844" style="margin-top:0px"></div>--%>
			<%--<button id="topbtn844" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>--%>
		</div>
		<div id="topInput844" class="am-u-sm-2">
			<%--<input id="topPool844" type="text" class="form-control left topp" style="background: #ffffff">--%>
			<%--<input id="taxPool844" type="text" class="form-control left top" style="background: #ffffff">--%>
			<%--<input id="waterPool844" type="text" class="form-control left top" style="background: #ffffff">--%>
		</div>
	</div>


	<div id="MaryFruitMachine" class="am-g am-g-fixed am-g-hide hide" style="margin-top: 25px">
		<div class="am-u-sm-4">
			<div id="top85" style="margin-top:0px"></div>
			<button id="topbtn85" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput85" class="am-u-sm-2">
			<input id="topPool85" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool85" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool85" type="text" class="form-control left top" style="background: #ffffff">
		</div>

		<div class="am-u-sm-4">
			<div id="top86" style="margin-top:0px"></div>
			<button id="topbtn86" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput86" class="am-u-sm-2">
			<input id="topPool86" type="text" class="form-control left topp" style="background: #ffffff" >
			<input id="taxPool86" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool86" type="text" class="form-control left top" style="background: #ffffff" >
		</div>

		<div class="am-u-sm-4">
			<div id="top87" style="margin-top:0px"></div>
			<button id="topbtn87" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput87" class="am-u-sm-2">
			<input id="topPool87" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool87" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool87" type="text" class="form-control left top" style="background: #ffffff">
		</div>

		<div class="am-u-sm-4">
			<div id="top88" style="margin-top:0px"></div>
			<button id="topbtn88" data-toggle="modal" data-target="#myModal" class="btn btn-primary button-width" style="z-index: 999">調整</button>
		</div>
		<div id="topInput88" class="am-u-sm-2">
			<input id="topPool88" type="text" class="form-control left topp" style="background: #ffffff">
			<input id="taxPool88" type="text" class="form-control left top" style="background: #ffffff">
			<input id="waterPool88" type="text" class="form-control left top" style="background: #ffffff">
		</div>
	</div>

	<div class="modal fade" id="myModal" tabindex="-1" role="dialog" aria-labelledby="myModalLabel" aria-hidden="true">
		<div class="modal-dialog" style="width: 80%;" >
			<div class="modal-content">
				<div class="modal-header">
					<button type="button" class="close" data-dismiss="modal" aria-hidden="true">&times;</button>
					<h4 class="modal-title" id="myModalLabel"></h4>
				</div>
				<div class="modal-body">
					<div class="am-g am-g-fixed">
						<div class="am-u-sm-9" >
							<div id="modelDate" style="width: 1000px;height: 300px"></div>
						</div>
						<shiro:hasPermission name="backstage:lake:edit"><div class="am-u-sm-3" style="margin-top: 0px">
							<div class="panel panel-default" style="width: 100%;margin-left: 0;margin-top:0px;border-radius:6px;">
								<div class="panel-body" style="background-color: #F8F9FA;">
									<div class="am-u-sm-9">
										<input id="out" type="text" class="form-control" placeholder="請輸入數值（正值）">
									</div>
									<div class="am-u-sm-3" style="margin-top: 0px;margin-left: -7%;">
										<button id="outDo" class="btn btn-primary">放水</button>
									</div>
									<div class="am-u-sm-9" style="margin-top: 10px">
										<input id="in" type="text" class="form-control" placeholder="請輸入數值（正值）">
									</div>
									<div class="am-u-sm-3" style="margin-top: 10px;margin-left: -7%;">
										<button id="inDo" class="btn btn-warning">抽水</button>
									</div>
									<div class="am-u-sm-12" style="margin-top: 10px">
										<input id="InOutTotal" type="text" class="form-control" placeholder="總抽水" disabled="disabled" style="background-color: #ffffff;">
									</div>
									<input id="key" type="text" style="display: none">
									<input id="value" type="text" style="display: none">
								</div>
							</div>
						</div></shiro:hasPermission>
					</div>
					<div class="panel panel-default" style="width: 100%;margin-left: 0;margin-top:0px;border-radius:6px;">
						<div class="panel-body" style="background-color: #ffffff;border-radius: 6px;box-shadow: 3px 3px 3px 3px #1e1e1e" >
							<table class="table table-bordered table-striped">
								<caption>在線玩家</caption>
								<thead>
								<tr id="tr_sty">
									<th>玩家ID</th>
									<th>玩家暱稱</th>
									<th>總金幣</th>
									<th>攜帶金幣</th>
									<th>銀行金幣</th>
									<th>上分數</th>
									<th>下分數</th>
									<th>控制分數</th>
									<th>控制概率</th>
									<th>總輸贏</th>
									<th>ip地址</th>
									<th>玩家機器碼</th>
									<th>狀態</th>
									<th>控制</th>
								</tr>
								</thead>
								<tbody id="mainBody">

								</tbody>
							</table>
						</div>
					</div>
					<div class="modal-footer">
						<button id="refresh" type="button" class="btn btn-primary">刷新</button>
						<button type="button" class="btn btn-default" data-dismiss="modal">關閉</button>
					</div>
				</div><!-- /.modal-content -->
			</div><!-- /.modal -->
		</div>
	</div>

		<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModal1">
			<div class="am-modal-dialog">
				<div class="am-modal-hd">管理界面
					<a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
				</div>
				<div class="am-modal-bd">
					<div class="row" style="width: 60%;margin:0 auto">
						<input id="NickNameShow" class="form-control fang" disabled type="text">
						<input id="useridShow" class="form-control fang mar" disabled type="text" >
						<input id="useridNeed" class="form-control fang mar" disabled type="text" style="display: none">
						<input id="poolServerId" class="form-control fang mar" disabled type="text" style="display: none">
						<input id="poolServerIdNeed" class="form-control fang mar" disabled type="text" style="display: none">
						<input id="totalCoinShow" class="form-control fang mar" disabled type="text">
						<input id="totalCoinShowNeed" class="form-control fang mar" disabled type="text" style="display: none">
						<input id="NetGameScoreShow" class="form-control fang mar" disabled type="text">
						<input id="NetGameScoreShowNeed" class="form-control fang mar" disabled type="text" style="display: none">
						<input id="status" class="form-control fang mar" disabled type="text">
					</div>

					<shiro:hasPermission name="backstage:lake:edit"><div id="numWhite" class="row" style="margin-top:15px">
						<div class="form-group">
							<div class="col-sm-1">
							</div>
							<div class="col-sm-7">
								<input id="addWhiteNum" class="form-control fang" type="text" placeholder="請輸入數值(正值)" />
							</div>
							<div class="col-sm-3">
								<button id="addWhite" class="btn btn-primary fang">加入白名單</button>
							</div>
							<div class="col-sm-1">
							</div>
						</div>
					</div>
					<div id="numBlack" class="row" style="margin-top:15px">
						<div class="form-group">
							<div class="col-sm-1">
							</div>
							<div class="col-sm-7">
								<input id="addBlackNum" class="form-control fang" type="text" placeholder="請輸入數值(正值)" />
							</div>
							<div class="col-sm-3">
								<button id="addBlack" class="btn btn-info fang">加入黑名單</button>
							</div>
							<div class="col-sm-1">
							</div>
						</div>
					</div></shiro:hasPermission>

					<div class="row" style="margin-top: 15px;">
						<div class="form-group">
							<div class="col-sm-1">
							</div>
							<div class="col-sm-5">
								<button id="closedAccount" class="btn btn-danger fang" style="width: 100%">封號</button>
							</div>
							<div class="col-sm-5">
								<button id="openAccount" class="btn btn-primary fang" style="width: 100%">解封</button>
							</div>
							<div class="col-sm-1">
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	<script>
		ctx = "${ctx}";
	</script>
		<script type="text/javascript" src="${ctxStatic}/jquery/jquery-1.9.1.min.js"></script>
		<script type="text/javascript" src="${ctxStatic}/bootstrap-3/js/bootstrap.min.js"></script>
		<script type="text/javascript" src="${ctxStatic}/amazeui/js/amazeui.min.js"></script>
		<script type="text/javascript" src="${ctxStatic}/amazeui/js/app.js"></script>
		<script type="text/javascript" src="${ctxStatic}/amazeui/js/iscroll.js"></script>
		<script type="text/javascript" src="${ctxStatic}/simpleAlert/js/simpleAlert.js"></script>
		<script type="text/javascript" src="${ctxStatic}/msgbox/msgbox.js"></script>
		<script type="text/javascript" src="${ctxStatic}/echarts/echarts.common.min.js"></script>
		<script type="text/javascript" src="${ctxStatic}/bootstrap-datetimepicker/moment-with-locales.js"></script>
		<script type="text/javascript" src="${ctxStatic}/bootstrap-datetimepicker/bootstrap-datetimepicker.min.js"></script>
		<script type="text/javascript" src="${ctxStatic}/bootstrap-datetimepicker/bootstrap-datetimepicker.zh-CN.js"></script>
		<script type="text/javascript" src="${ctxStatic}/project_js/poolscontrol.js"></script>
</body>
</html>