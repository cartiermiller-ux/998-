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
        border: 0px solid #ffffff;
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
    .modal-header {
        background: #9579b3;
        color: #ffffff;
        border-radius: 10px 10px 0 0;
        border-bottom: 0px solid #e5e5e5;
    }

    .modal-footer{
        border-top: 0px solid #e5e5e5;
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
        <div class="form-group">
            <div class="control-label col-sm-12">
                <div class="col-sm-1"></div>
                <div class="col-sm-3" style="padding-top: 20px">
                    <div>
                        <label class="control-label col-sm-5 CN" for="overWinScore">剩餘點控分數(贏):</label>
                        <label class="control-label col-sm-5 EN" for="overWinScore">Remaining Cheating Score(Win):</label>
                        <div class="col-sm-5" >
                            <input type='text' class="form-control fang" id='overWinScore' readonly/>
                        </div>
                    </div>
                    <div style="margin-top: 50px">
                        <label class="control-label col-sm-5 CN" for="overLoseScore">剩餘點控分數(輸):</label>
                        <label class="control-label col-sm-5 EN" for="overLoseScore">Remaining Cheating Score(Loss):</label>
                        <div class="col-sm-5" >
                            <input type='text' class="form-control fang" id='overLoseScore' readonly/>
                        </div>
                    </div>
                </div>
                <div class="col-sm-3" style="padding-top: 20px">
                    <div>
                        <label class="control-label col-sm-5 CN" for="finishWinScore" style="float: left">完成點控分數(贏):</label>
                        <label class="control-label col-sm-5 EN" for="finishWinScore" style="float: left">Finish Cheating Score(Win):</label>
                        <div class="col-sm-5" >
                            <input type='text' class="form-control fang" id='finishWinScore' readonly/>
                        </div>
                    </div>
                    <div style="margin-top: 50px">
                        <label class="control-label col-sm-5 CN" for="finishLoseScore" >完成點控分數(輸):</label>
                        <label class="control-label col-sm-5 EN" for="finishLoseScore" >Finish Cheating Score(Loss):</label>
                        <div class="col-sm-5" >
                            <input type='text' class="form-control fang" id='finishLoseScore' readonly/>
                        </div>
                    </div>
                </div>
                <div class="col-sm-3" style="padding-top: 20px">
                    <div>
                        <label class="control-label col-sm-5 CN" for="finishLoseScore" >取消點控分數(赢):</label>
                        <label class="control-label col-sm-5 EN" for="finishLoseScore" >Cancel Cheating Score(Win):</label>
                        <div class="col-sm-5" >
                            <input type='text' class="form-control fang" id='cancelWinScore' readonly/>
                        </div>
                    </div>
                    <div style="margin-top: 50px">
                        <label class="control-label col-sm-5 CN" for="finishLoseScore" >取消點控分數(輸):</label>
                        <label class="control-label col-sm-5 EN" for="finishLoseScore" >Cancel Cheating Score(Loss):</label>
                        <div class="col-sm-5" >
                            <input type='text' class="form-control fang" id='cancelLoseScore' readonly/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="tpl-portlet">
            <div class="tpl-scrollable">
                <table id="maintable">
                </table>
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
                <input id="useridShow" class="form-control fang mar" disabled type="text">
                <input id="useridNeed" class="form-control fang mar" disabled type="text" style="display: none">
                <input id="startScoreShow" class="form-control fang mar" disabled type="text">
                <input id="bScoreShow" class="form-control fang mar" disabled type="text">
                <input id="startScoreShowNeed" class="form-control fang mar" disabled type="text" style="display: none">
                <input id="bScoreShowNeed" class="form-control fang mar" disabled type="text" style="display: none">
                <input id="totalCoinShow" class="form-control fang mar" disabled type="text">
                <input id="NetGameScoreShow" class="form-control fang mar" disabled type="text">
                <input id="totalCoinShowNeed" class="form-control fang mar" disabled type="text" style="display: none">
                <input id="NetGameScoreShowNeed" class="form-control fang mar" disabled type="text" style="display: none">
                <input id="status" class="form-control fang mar" disabled type="text">
            </div>

            <shiro:hasPermission name="blackwhitelog:userLog:edit">
                <div class="row" style="margin-top:15px">
                    <div class="form-group">
                        <div class="col-sm-1">
                        </div>
                        <div class="col-sm-8">
                            <input id="setDescription" class="form-control fang" type="text" placeholder="點控理由"/>
                        </div>
                        <div class="col-sm-1">
                        </div>
                    </div>
                </div>
                <div class="row" style="margin-top:15px">
                    <div class="form-group">
                        <div class="col-sm-1">
                        </div>
                        <div class="col-sm-4">
                            <input id="setProbabilityNum" class="form-control fang" type="text" placeholder="輸入作弊率(整數)"/>
                        </div>
                        <div class="col-sm-4">
                            <input id="setScoreNum" class="form-control fang" type="text" placeholder="輸入作弊分(正值)"/>
                        </div>
                        <div class="col-sm-2">
                            <button id="setProbability" class="btn btn-warning">設置</button>
                        </div>
                        <div class="col-sm-1">
                        </div>
                    </div>
                </div>
            </shiro:hasPermission>
            <div class="row" style="margin-top: 15px;">
                <div class="form-group">
                    <div class="col-sm-2">
                    </div>
                    <div class="col-sm-4">
                        <button id="closedAccount" class="btn btn-danger" style="width: 100%">封號</button>
                    </div>
                    <div class="col-sm-4">
                        <button id="openAccount" class="btn btn-success" style="width: 100%">解封</button>
                    </div>
                    <div class="col-sm-2">
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>


<%----------------------------------------------------------------------------%>
<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModalalPro">
    <div class="am-modal-dialog" style="width: 20%">
        <div class="am-modal-hd">
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="am-modal-bd">
            <shiro:hasPermission name="usergold:userScoreInfo:edit">
                <div class="am-g" style="margin-top:15px">
                    <div class="col-sm-8">
                        <input id="setDescriptionPro" class="form-control fang" type="text" placeholder="點控理由(限10字内)"/>
                    </div>
                    <div class="col-sm-4">
                    </div>
                </div>
                <div class="am-g" style="margin-top:15px">
                    <div class="col-sm-8">
                        <input id="setNumPro" class="form-control fang" type="text" placeholder="輸入修改數值(-1000-1000)"/>
                    </div>
                    <div class="col-sm-3">
                        <button id="setPro" class="btn btn-warning">修改</button>
                    </div>
                    <div class="col-sm-1">
                    </div>
                </div>
            </shiro:hasPermission>
        </div>
    </div>
</div>


<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModalalScore">
    <div class="am-modal-dialog" style="width: 20%">
        <div class="am-modal-hd">
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="am-modal-bd">
            <shiro:hasPermission name="usergold:userScoreInfo:edit">
                <div class="am-g" style="margin-top:15px">
                    <div class="col-sm-8">
                        <input id="setDescriptionScore" class="form-control fang" type="text" placeholder="點控理由(限10字内)"/>
                    </div>
                    <div class="col-sm-4">
                    </div>
                </div>
                <div class="am-g" style="margin-top:15px">
                    <div class="col-sm-8">
                        <input id="setNumScore" class="form-control fang" type="text" placeholder="輸入修改數值(整數)"/>
                    </div>
                    <div class="col-sm-3">
                        <button id="setScore" class="btn btn-warning">修改</button>
                    </div>
                    <div class="col-sm-1">
                    </div>
                </div>
            </shiro:hasPermission>
        </div>
    </div>
</div>


<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModalN">
    <div class="am-modal-dialog" style="width: 70%">
        <div class="am-modal-hd modal-header">
            <h2>用戶詳情</h2>
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="am-modal-bd" style="margin-top: 20px;">
            <div class="row" style="width: 95%;margin:0 auto">
                <div class="am-g">
                    <div class="am-u-sm-2">
                        <label class="control-label CN" for="useridNShow">用戶Id:</label>
                        <label class="control-label EN" for="useridNShow">User Id:</label>
                    </div>
                    <div class="am-u-sm-2">
                        <input class="am-form-field fang" id="useridNShow" type="text" readonly/>
                    </div>
                    <div class="am-u-sm-2">
                        <button id="AssociationQuery" class="btn btn-primary" data-am-loading="{spinner: 'circle-o-notch', loadingText: '查詢中...', resetText: '關聯用戶'}">關聯用戶</button>
                    </div>
                    <label class="am-u-sm-2 control-label CN" for="BuyScoreNShow">總上分:</label>
                    <label class="am-u-sm-2 control-label EN" for="BuyScoreNShow">Total Deposit:</label>
                    <div class="am-u-sm-4">
                        <input class="am-form-field fang" id="BuyScoreNShow" type="text" readonly/>
                    </div>
                </div>

                <div class="am-g">
                    <label class="am-u-sm-2 control-label CN" for="NickNameNShow">用戶暱稱:</label>
                    <label class="am-u-sm-2 control-label EN" for="NickNameNShow">User Nick Name:</label>
                    <div class="am-u-sm-4">
                        <input class="am-form-field fang" id="NickNameNShow" type="text" readonly/>
                    </div>
                    <label class="am-u-sm-2 control-label CN" for="SellScoreNShow">總下分:</label>
                    <label class="am-u-sm-2 control-label EN" for="SellScoreNShow">Total Withdrawal:</label>
                    <div class="am-u-sm-4">
                        <input class="am-form-field fang" id="SellScoreNShow" type="text" readonly/>
                    </div>
                </div>
            </div>

            <div class="row" style="width: 95%;margin:0 auto">
                <div class="am-g">
                    <label class="am-u-sm-2 control-label CN" for="RegisterDateNShow">註冊日期:</label>
                    <label class="am-u-sm-2 control-label EN" for="RegisterDateNShow">Registration Date:</label>
                    <div class="am-u-sm-4">
                        <input class="am-form-field fang" id="RegisterDateNShow" type="text" readonly/>
                    </div>
                    <label class="am-u-sm-2 control-label CN" for="NetGameScoreNShow">總輸贏:</label>
                    <label class="am-u-sm-2 control-label EN" for="NetGameScoreNShow">Total Win/Loss:</label>
                    <div class="am-u-sm-4">
                        <input class="am-form-field fang" id="NetGameScoreNShow" type="text" readonly/>
                    </div>
                </div>

                <div class="am-g">
                    <label class="am-u-sm-2 control-label CN" for="AccountStatusN">賬號狀態:</label>
                    <label class="am-u-sm-2 control-label EN" for="AccountStatusN">Account Status:</label>
                    <div class="am-u-sm-4">
                        <input class="am-form-field fang" id="AccountStatusN" type="text" readonly/>
                        <input class="am-form-field fang" id="AccountStatusNNeed" type="text" style="display: none" readonly/>
                    </div>
                    <label class="am-u-sm-2 control-label CN" for="NetGameScoreShow2">關聯賬號總輸贏:</label>
                    <label class="am-u-sm-2 control-label EN" for="NetGameScoreShow2">Linked Account Total Win/Loss:</label>
                    <div class="am-u-sm-4">
                        <input class="am-form-field fang" id="NetGameScoreShow2" type="text" readonly/>
                    </div>
                </div>
            </div>

            <div class="row" style="width: 95%;margin:0 auto">
                <div class="am-g">
                    <label class="am-u-sm-2 control-label CN" for="userScoreN">攜帶金幣:</label>
                    <label class="am-u-sm-2 control-label EN" for="userScoreN">Carrying Score:</label>
                    <div class="am-u-sm-4">
                        <input class="am-form-field fang" id="userScoreN" type="text" readonly/>
                    </div>
                    <label class="am-u-sm-2 control-label CN" for="TodayNetGameScore">今日輸贏:</label>
                    <label class="am-u-sm-2 control-label EN" for="TodayNetGameScore">Today Win/Loss:</label>
                    <div class="am-u-sm-4">
                        <input class="am-form-field fang" id="TodayNetGameScore" type="text" readonly/>
                    </div>
                </div>

                <div class="am-g">
                    <label class="am-u-sm-2 control-label CN" for="InsureScoreNShow">銀行金幣:</label>
                    <label class="am-u-sm-2 control-label EN" for="InsureScoreNShow">Bank Score:</label>
                    <div class="am-u-sm-4">
                        <input class="am-form-field fang" id="InsureScoreNShow" type="text" readonly/>
                    </div>
                    <label class="am-u-sm-2 control-label CN" for="cProbability">作弊率:</label>
                    <label class="am-u-sm-2 control-label EN" for="cProbability">Cheating Rate:</label>
                    <div class="am-u-sm-4">
                        <input class="am-form-field fang" id="cProbability" type="text" readonly/>
                    </div>
                </div>
            </div>

            <div class="row" style="width: 95%;margin:0 auto">
                <div class="am-g">
                    <label class="am-u-sm-2 control-label CN" for="totalCoinNShow">總金幣:</label>
                    <label class="am-u-sm-2 control-label EN" for="totalCoinNShow">Total Score:</label>
                    <div class="am-u-sm-4">
                        <input class="am-form-field fang" id="totalCoinNShow" type="text" readonly/>
                    </div>
                    <label class="am-u-sm-2 control-label CN" for="cScore">剩餘作弊分數:</label>
                    <label class="am-u-sm-2 control-label EN" for="cScore">Residual Cheating Score:</label>
                    <div class="am-u-sm-4">
                        <input class="am-form-field fang" id="cScore" type="text" readonly/>
                    </div>
                </div>

                <div class="am-g">
                    <label class="am-u-sm-2 control-label CN" for="nowStatus">當前狀態:</label>
                    <label class="am-u-sm-2 control-label EN" for="nowStatus">Current State:</label>
                    <div class="am-u-sm-4">
                        <input class="am-form-field fang" id="nowStatus" type="text" readonly/>
                    </div>
                    <label class="am-u-sm-2 control-label CN" for="finishTime">上次點控完成時間:</label>
                    <label class="am-u-sm-2 control-label EN" for="finishTime">Last Cheating Completion Time:</label>
                    <div class="am-u-sm-4">
                        <input class="am-form-field fang" id="finishTime" type="text" readonly/>
                    </div>
                </div>
            </div>

            <div class="row" style="width: 95%;margin:0 auto">
                <div class="am-g">
                    <label class="am-u-sm-2 control-label CN" for="LastLogonDateNShow">最後登錄時間:</label>
                    <label class="am-u-sm-2 control-label EN" for="LastLogonDateNShow">Last Login Time:</label>
                    <div class="am-u-sm-4">
                        <input class="am-form-field fang" id="LastLogonDateNShow" type="text" readonly/>
                    </div>
                    <label class="am-u-sm-2 control-label" for="test2" style="display: none">最後登錄時間:</label>
                    <div class="am-u-sm-4" style="display: none">
                        <input class="am-form-field fang" id="test2" type="text" readonly/>
                    </div>
                </div>
            </div>

            <div class="row" style="width: 95%;margin-left:10%;padding:1%;">
                <div class="am-g">
                    <div class="am-u-sm-1">
                    </div>
                    <div class="am-u-sm-2">
                        <button id="CoinModify" class="btn btn-primary" data-am-loading="{spinner: 'circle-o-notch', loadingText: '查詢中...', resetText: '关联查詢'}">金幣變動記錄</button>
                    </div>
                    <shiro:hasPermission name="blackwhitelog:userLog:edit">
                        <div class="am-u-sm-2">
                            <button id="ProModify" class="btn btn-warning" data-am-loading="{spinner: 'circle-o-notch', loadingText: '修改中...', resetText: '修改作弊率'}">修改作弊率</button>
                        </div>
                    </shiro:hasPermission>
                    <div class="am-u-sm-2">
                        <button id="ConModify" class="btn btn-primary" data-am-loading="{spinner: 'circle-o-notch', loadingText: '查詢中...', resetText: '关联查詢'}">點控記錄</button>
                    </div>
                    <shiro:hasPermission name="blackwhitelog:userLog:kickUser">
                        <div class="am-u-sm-2">
                            <button id="KillModify" class="btn btn-danger" data-am-loading="{spinner: 'circle-o-notch', loadingText: '操作中...', resetText: '封禁/解封'}">封禁/解封</button>
                        </div>
                    </shiro:hasPermission>
                    <div class="am-u-sm-2">
                        <button id="TransModify" class="btn btn-primary" data-am-loading="{spinner: 'circle-o-notch', loadingText: '查詢中...', resetText: '轉賬記錄'}">轉賬記錄</button>
                    </div>
                    <div class="am-u-sm-1">
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>


<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModa2">
    <div class="am-modal-dialog" style="width: 90%;height: 85%">
        <div class="am-modal-hd"><span class="CN">金幣變動記錄</span><span class="EN">Score Change Record</span>
            <span name="userName" style="font-size: 15px;color:gray;"></span>
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="am-modal-bd" style="margin-top: 20px;">
            <div class="col-sm-4" style="padding-top: 10px">
                <a class='input-group date' id='datetimepicker3'>
                    <input type='text' class="form-control fang" id='begindate'  placeholder="搜索日期"/>
                    <span class="input-group-addon fang">
                    <span class="glyphicon glyphicon-calendar"></span>
                    </span>
                </a>
            </div>
            <div class="col-sm-2" style="padding-top: 5px">
                <button id="QueryTransInfo" class="am-btn am-btn-primary" style="background: #9579b3;border: #9579b3" data-am-loading="{spinner: 'circle-o-notch', loadingText: '查詢中...', resetText: '查詢'}">查詢</button>
            </div>
            <div class="am-g">
                <div class="am-u-sm-8">
                    <table id="TransInfo">
                    </table>
                </div>
                <div class="am-u-sm-4">
                    <table class="table table-bordered table-striped">
                        <thead>
                        <tr>
                            <th class="CN">場次</th>
                            <th class="CN">輸贏</th>
                            <th class="EN">Game Room</th>
                            <th class="EN">Win/Loss</th>
                        </tr>
                        </thead>
                        <tbody id="HouseWinLose">
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
</div>
<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModa3">
    <div class="am-modal-dialog" style="width: 90%;height:80%;">
        <div class="am-modal-hd"><span class="CN">轉賬記錄</span><span class="EN">Transfer Record</span>
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="am-modal-bd" style="margin-top: 20px;">
            <div class="am-g">
                <table id="TransInfoTo">
                </table>
            </div>
        </div>
    </div>
</div>

<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModa4" style="background: #8b9195">
    <div class="am-modal-dialog">
        <div class="am-modal-hd"><span class="CN">設置作弊率</span><span class="EN">Set Cheating Rate</span>
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="am-modal-bd">
            <shiro:hasPermission name="blackwhitelog:userLog:edit">
                <div class="row" style="margin-top:15px">
                    <div class="form-group">
                        <div class="col-sm-1">
                        </div>
                        <div class="col-sm-8">
                            <input id="setDescriptionN" class="form-control fang" type="text" placeholder="點控理由(限10字内)"/>
                        </div>
                        <div class="col-sm-1">
                        </div>
                    </div>
                </div>
                <div class="row" style="margin-top:15px">
                    <div class="form-group">
                        <div class="col-sm-1">
                        </div>
                        <div class="col-sm-4">
                            <input id="setProbabilityNumN" class="form-control fang" type="text" placeholder="輸入作弊率(整數)"/>
                        </div>
                        <div class="col-sm-4">
                            <input id="setScoreNumN" class="form-control fang" type="text" placeholder="輸入作弊分(正值)"/>
                        </div>
                        <div class="col-sm-2">
                            <button id="setProbabilityN" class="btn btn-warning">設置</button>
                        </div>
                        <div class="col-sm-1">
                        </div>
                    </div>
                </div>
            </shiro:hasPermission>
        </div>
    </div>
</div>

<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModa5">
    <div class="am-modal-dialog" style="width: 90%;">
        <div class="am-modal-hd"><span class="CN">點控記錄</span><span class="EN">Cheating Record</span>
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="am-modal-bd" style="margin-top: 20px;">
            <div class="panel-heading" style="margin-bottom: -1%">
                <div class="am-modal-hd CN">進行中點控任務</div>
                <div class="am-modal-hd EN">Processing Cheating Task</div>
            </div>
            <div class="am-g">
                <table id="ControlInfo">
                </table>
            </div>
            <div class="panel-heading" style="margin-bottom: -1%">
                <div class="am-modal-hd CN">已完成點控任務</div>
                <div class="am-modal-hd EN">Finish Cheating Task</div>
            </div>
            <div class="am-g">
                <table id="ControlFinish">
                </table>
            </div>
        </div>
    </div>
</div>

<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModa6">
    <div class="am-modal-dialog" style="width: 90%;">
        <div class="am-modal-hd"><span class="CN">關聯賬戶</span><span class="EN">Linked Account</span>
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="am-modal-bd" style="margin-top: 20px;">
            <div class="am-g">
                <table id="correlationAccount">
                </table>
            </div>
        </div>
    </div>
</div>

<input id="UserStatusNeed" type="text" style="display: none">
<input id="IsVisitorNeed" type="text" style="display: none">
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
<script type="text/javascript" src="${ctxStatic}/project_js/querylog.js?randomId=<%=Math.random()%>"></script>
</body>
</html>
