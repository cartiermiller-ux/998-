<%@ page contentType="text/html;charset=UTF-8" %>
<%@ include file="/WEB-INF/views/include/taglib.jsp" %>
<!DOCTYPE html>
<html>
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
    <title></title>
    <link rel="stylesheet" href="${ctxStatic}/bootstrap-3/css/bootstrap.min.css">
    <link rel="stylesheet" href="${ctxStatic}/amazeui/css/amazeui.min.css">
    <link rel="stylesheet" href="${ctxStatic}/amazeui/css/admin.css">
    <link rel="stylesheet" href="${ctxStatic}/amazeui/css/app.css">
    <link rel="stylesheet" href="${ctxStatic}/amazeui/zeroModal.css">
    <link rel="stylesheet" href="${ctxStatic}/bootstraptable/bootstrap-table.css">
    <link rel="stylesheet" href="${ctxStatic}/simpleAlert/css/simpleAlert.css">
    <link rel="stylesheet" href="${ctxStatic}/msgbox/msgbox.css">
    <link rel="stylesheet" href="${ctxStatic}/bootstrap-datetimepicker/bootstrap-datetimepicker.min.css">
</head>
<style>

    .mar {
        margin-top: 6px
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
        border: 1px solid;
        background: #ffffff;
    }

    .goPage {
        float: right;
        margin-left: 5px;
        margin-top: 13px;
        height: 30px;
    }

    .goPage pageBtn {
        border: 1px solid;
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
    }
    table>tbody>tr{
        height: 54px;
    }

    .am-u-sm-2{
        text-align: right;
    }
    .am-g{
        margin-top:10px
    }
    .am-form-field{
        border-bottom: 0px solid #c2cad8
    }
    .text-red{
        color:red;
    }
    .am-btn {
        width:100%
    }

    #myModalalPro {
        position: fixed;
        z-index: 9999;
        background: rgba(28,69,68,0.11);
    }
    #myModalalScore {
        position: fixed;
        z-index: 9999;
        background: rgba(28,69,68,0.11);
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
<div class="row">
    <div class="am-u-md-12 am-u-sm-12 row-mb">
        <div class="tpl-portlet">
            <div class="tpl-portlet-title">
                <form id="formSearch" class="form-horizontal">
                    <div class="form-group">
                        <div class="control-label col-sm-4">
                            <label class="control-label col-sm-3 CN" for="userid">玩家ID:</label>
                            <label class="control-label col-sm-3 EN" for="userid">User ID:</label>
                            <div class="col-sm-3" style="padding-top: 4px">
                                <input type='text' class="form-control fang" id='userid' placeholder="玩家ID"/>
                            </div>
                            <label class="control-label col-sm-3 CN" for="NickName">玩家暱稱:</label>
                            <label class="control-label col-sm-3 EN" for="NickName">Nick Name:</label>
                            <div class="col-sm-3" style="padding-top: 4px">
                                <input type='text' class="form-control fang" id='NickName' placeholder="玩家暱稱"/>
                            </div>
                        </div>
                        <div class="control-label col-sm-6">
                            <label class="control-label col-sm-2 CN" for="datetimepicker1">日期:</label>
                            <label class="control-label col-sm-2 EN" for="datetimepicker1">Date:</label>
                            <div class="col-sm-3" style="padding-top: 4px">
                                <a class='input-group date' id='datetimepicker1'>
                                    <input type='text' class="form-control fang" id='registerDateBegin' placeholder="日期"/>
                                    <span class="input-group-addon fang">
									<span class="glyphicon glyphicon-calendar"></span>
								</span>
                                </a>
                            </div>
                            <label class="control-label col-sm-2 CN" for="datetimepicker2" style="width: 50px">到:</label>
                            <label class="control-label col-sm-2 EN" for="datetimepicker2" style="width: 50px">To:</label>
                            <div class="col-sm-3" style="padding-top: 4px">
                                <a class='input-group date' id='datetimepicker2'>
                                    <input type='text' class="form-control fang" id='registerDateEnd' placeholder="日期"/>
                                    <span class="input-group-addon fang">
									<span class="glyphicon glyphicon-calendar"></span>
								</span>
                                </a>
                            </div>
                        </div>
                        <div class="control-label col-sm-2">
                            <div class="col-sm-12" style="text-align:left;">
                                <button id="query" type="button" style="margin-left:50px" class="btn btn-primary">
                                    查詢
                                </button>
                                <button id="reset" type="button" style="margin-left:50px" class="btn btn-primary">
                                    重置
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
            <div class="tpl-scrollable">
                <table id="maintable" class="text-nowrap">
                </table>
            </div>
        </div>
    </div>
</div>



<input id="UserStatusNeed" type="text" style="display: none">
<input id="IsVisitorNeed" type="text" style="display: none">
<input id="totalCoinNShow" type="text" style="display: none"/>
<input id="newUserNeed" type="hidden"/>
<input id="typeUser" type="text" style="display: none" value="1">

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
<script type="text/javascript" src="${ctxStatic}/project_js/everyDayWinLose.js?randomId=<%=Math.random()%>"></script>
</body>
</html>
