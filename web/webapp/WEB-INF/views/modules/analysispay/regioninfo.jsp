<%@ page contentType="text/html;charset=UTF-8" %>
<%@ include file="/WEB-INF/views/include/taglib.jsp"%>
<html>
<head>
    <title>IP地址信息</title>
    <link rel="stylesheet" href="${ctxStatic}/bootstrap-3/css/bootstrap.min.css">
    <link rel="stylesheet" href="${ctxStatic}/bootstrap-datetimepicker/bootstrap-datetimepicker.min.css">
</head>
<style>
    .fang{
        border-radius: 6px;
        background: #ffffff;
        border:0px solid;
        color: #818183;
    }
    .container-fluid{
        background: #F8F9FA;
    }
    .btn-primary{
        background: #9579b3;
        border-color:#9579b3
    }
</style>
<body>
<div class="container-fluid">
    <div class="row-fluid">
        <div class="col-xs-12">
            <div id="registerregion" style="height: 400px;width: auto;box-shadow:0px 0px  3px 3px #e8e8e8;"></div>
        </div>
        <div class="col-xs-12">
            <div id="heading" style="height: 400px;width: auto;box-shadow:0px 0px  3px 3px #e8e8e8;"></div>
        </div>
    </div>
    <div class="row-fluid">
        <div class="col-xs-12" style="padding-top: 15px">
            <div style="margin-left: 5%">
                <a class='input-group date' id='datetimepicker1' style="width: 20%;float: left;">
                    <input type='text' class="form-control fang" id='begindate'  placeholder="日期選擇" />
                    <span class="input-group-addon fang">
								<span class="glyphicon glyphicon-calendar"></span>
							</span>
                </a>
                <select class="form-control fang" style="margin-left:50px;float: left;width: 120px;" id="searchChange">
                    <option value="0">周圖</option>
                    <option value="1">半月圖</option>
                    <option value="2">月圖</option>
                </select>
                <input type='text' class="form-control fang" id='region' style="margin-left:50px;float: left;width: 120px;" placeholder="地區查詢" />
                <button id="query" type="button" style="margin-left:50px;float: left;" class="btn btn-primary">查詢</button>
                <button id="reset" type="button" style="margin-left:50px;float: left;" class="btn btn-primary">重置</button>
            </div>
            <div id="totalData" style="height: 400px;padding-left: 25px;margin-top:50px;box-shadow:0px 0px  3px 3px #e8e8e8;"></div>
        </div>
    </div>
</div>

<script>
    ctx = "${ctx}";
</script>
<script type="text/javascript" src="${ctxStatic}/jquery/jquery-1.9.1.min.js"></script>
<script type="text/javascript" src="${ctxStatic}/bootstrap-3/js/bootstrap.min.js"></script>
<script type="text/javascript" src="${ctxStatic}/echarts/echarts.common.min.js"></script>
<script type="text/javascript" src="${ctxStatic}/bootstrap-datetimepicker/moment-with-locales.js"></script>
<script type="text/javascript" src="${ctxStatic}/bootstrap-datetimepicker/bootstrap-datetimepicker.min.js"></script>
<script type="text/javascript" src="${ctxStatic}/bootstrap-datetimepicker/bootstrap-datetimepicker.zh-CN.js"></script>
<script type="text/javascript" src="${ctxStatic}/project_js/regioninfo.js?randomId=<%=Math.random()%>"></script>

</body>
</html>