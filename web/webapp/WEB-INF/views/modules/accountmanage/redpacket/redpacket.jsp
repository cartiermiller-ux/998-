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
        color: #818183;
    }

    table>tbody>tr{
        height: 51px;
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
    .input-xlarge{
        width: 15%;
    }
    .language-dis{
        display: none;
    }
</style>
<body>
<div class="panel panel-default" style="width: 100%;margin-left: 0;margin-top:0px;border-radius:0px;border: 0px solid">
    <div class="panel-body"  style="margin-top: 0px;margin-bottom: 0px;background-color: #F8F9FA;">
        <form class="form-horizontal" style="margin-left: 50px;">
            <fieldset>
                <div id="legend" class="">
                    <legend class="CN">紅包管理</legend>
                    <legend class="EN">Angpow management</legend>
                </div>
                <div class="control-group">
                    <label class="control-label CN">發放方式</label>
                    <label class="control-label EN">Distribution method</label>
                    <div class="controls">
                        <span><input type="radio" name="redType" id="one" value="0" checked><span class="CN">指定發放</span><span class="EN">Designated Release</span></span>
                        <span style="padding-left: 5%;"><input type="radio" name="redType" id="all" value="1"><span class="CN">全局發放</span><span class="EN">Global Release</span></span>
                    </div>
                </div>
                <div class="control-group">
                    <label class="control-label CN" for="touser">指定贈送玩家</label>
                    <label class="control-label EN" for="touser">Designated gift player</label>
                    <div class="controls">
                        <input id="touser" type="text" placeholder="指定贈送玩家" class="input-xlarge form-control" style="background: #ffffff" autocomplete="off">
                        <p class="help-block" style="color: #d82223;font-size: smaller" id="userAlert"></p>
                        <p class="help-block CN" style="color: grey;font-size: smaller">註:多個玩家以英文","隔開</p>
                        <p class="help-block EN" style="color: grey;font-size: smaller">Note: Multiple players are separated by English ","</p>
                    </div>
                </div>
                <div class="control-group">
                    <label class="control-label CN" for="title">繁體内容</label>
                    <label class="control-label EN" for="title">Traditional content</label>
                    <div class="controls">
                        <input id="title" type="text" placeholder="内容" class="input-xlarge form-control" style="background: #ffffff">
                    </div>
                </div>
                <div class="control-group">
                    <label class="control-label CN" for="title-en">英文内容</label>
                    <label class="control-label EN" for="title-en">English content</label>
                    <div class="controls">
                        <input id="title-en" type="text" placeholder="英文内容" class="input-xlarge form-control" style="background: #ffffff">
                    </div>
                </div>
                <div class="control-group">
                    <label class="control-label CN" for="totalAmount">縂金額</label>
                    <label class="control-label EN" for="totalAmount">Total amount</label>
                    <div class="controls">
                        <input id="totalAmount" type="text" placeholder="縂金額" class="input-xlarge form-control" style="background: #ffffff" autocomplete="off">
                    </div>
                </div>

                <div class="control-group">
                    <label class="control-label CN" for="num">縂數量</label>
                    <label class="control-label EN" for="num">Total</label>
                    <div class="controls">
                        <input id="num" type="text" placeholder="縂數量" class="input-xlarge form-control" autocomplete="off">
                    </div>
                </div>

                <div class="control-group">
                    <label class="control-label CN" for="condition">紅包領取條件</label>
                    <label class="control-label EN" for="condition">Angpow collection conditions</label>
                    <div class="controls">
                        <select id="condition" class="input-xlarge form-control">

                        </select>
                    </div>
                </div>

                <div class="control-group" id="limitArea" hidden>
                    <label class="control-label CN" for="limitAmount">單個紅包限額</label>
                    <label class="control-label EN" for="limitAmount">Single Angpow limit</label>
                    <div class="controls">
                        <input id="limitAmount" type="text" placeholder="單個紅包限額" class="input-xlarge form-control">
                        <p class="help-block CN" style="color: grey;font-size: smaller">註:限額不能小於(總金額除以總數量)</p>
                        <p class="help-block EN" style="color: grey;font-size: smaller">Note: The limit cannot be less than (total amount divided by total quantity)</p>
                    </div>
                </div>

                <div class="control-group" id="sendType-hide">
                    <label class="control-label CN" for="sendType">類型</label>
                    <label class="control-label EN" for="sendType">Type</label>
                    <div class="controls">
                        <select id="sendType" class="input-xlarge form-control">

                        </select>
                    </div>
                </div>
                <div class="control-group">
                    <button id="comfirm" type="button" class="btn btn-primary" style="margin-top: 10px">確定</button>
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
<script type="text/javascript" src="${ctxStatic}/amazeui/lib/mustache.js"></script>
<script type="text/javascript" src="${ctxStatic}/amazeui/zeroModal.js"></script>
<script type="text/javascript" src="${ctxStatic}/bootstraptable/bootstrap-table.js"></script>
<script type="text/javascript" src="${ctxStatic}/bootstraptable/locale/bootstrap-table-zh-CN.min.js"></script>
<script type="text/javascript" src="${ctxStatic}/simpleAlert/js/simpleAlert.js"></script>
<script type="text/javascript" src="${ctxStatic}/msgbox/msgbox.js"></script>
<script type="text/javascript" src="${ctxStatic}/bootstrap-datetimepicker/moment-with-locales.js"></script>
<script type="text/javascript" src="${ctxStatic}/bootstrap-datetimepicker/bootstrap-datetimepicker.min.js"></script>
<script type="text/javascript" src="${ctxStatic}/bootstrap-datetimepicker/bootstrap-datetimepicker.zh-CN.js"></script>
<script type="text/javascript" src="${ctxStatic}/project_js/accountmanage/redpacket/redpacket.js?randomId=<%=Math.random()%>"></script>
</body>
</html>
