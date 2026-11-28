<%@ page contentType="text/html;charset=UTF-8" %>
<%@ include file="/WEB-INF/views/include/taglib.jsp" %>
<!DOCTYPE html>
<html>
<head>
    <meta http-equiv="Content-Type"  content="text/html; charset=utf-8"/>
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
        padding: 12px 12px 12px 0px;
        background-color: #F8F9FA;
        border-radius: 4px;
    }
    .row-mb {
         margin-bottom: 0px;
    }
    .tpl-scrollable {
        min-height: 200px;
    }
    .fang{
        background-color: #ffffff;
        border-radius: 6px;
        border:0px solid;
        color: #818183;
    }

    table>tbody>tr{
        height: 30px;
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

    .center{
        text-align: center;
        border-left:1.3px solid #919191
    }
    .language-dis{
        display: none;
    }
</style>
<body>
<div class="row">
    <div class="am-u-md-12 am-u-sm-12 row-mb">
        <div class="tpl-portlet">
           <!--  <div class="tpl-scrollable">
                <div class="form-group"  style="padding-bottom: 10px">
                    <div class="col-sm-2">
                        <input type='text' class="form-control fang" id='members' style="background-color: #dc4a38;border-radius: 60px;color: white;width:80%;text-align:center;font-weight: 700;" readonly/>
                    </div>
                    <div class="col-sm-1 center">
                        <a id="addmember" data-am-modal="{target: '#myModal', closeViaDimmer: 0}" type="button"><span class="CN">新增代理</span><span class="EN">New agent</span></a>
                    </div>
                    <%--<div class="col-sm-1 center">--%>
                        <%--<a id="memberscore" data-am-modal="{target: '#myModal2', closeViaDimmer: 0}" type="button"><span class="CN">代理總賬</span><span class="EN">Agent Managaemnt</span></a>--%>
                    <%--</div>--%>
                    <div class="col-sm-1 center">
                        <a id="refreshmember"><span class="CN">刷新代理列表</span><span class="EN">Refresh</span></a>
                    </div>
                </div>
                <table id="maintable" class="text-nowrap">
                </table>
            </div> -->
            <div class="tpl-scrollable">
                <div class="form-group" style="padding-bottom: 10px">
                    <div class="col-sm-2">
                        <input type='text' class="form-control fang" id='users' style="background-color: #dc4a38;border-radius: 60px;color: white;width:80%;text-align:center;font-weight: 700;" readonly/>
                    </div>
                    <!--<div class="col-sm-1 center">
                        <a id="adduser" data-am-modal="{target: '#myModal1', closeViaDimmer: 0}" type="button"><span class="CN">新增玩家</span><span class="EN">Add player</span></a>
                    </div>-->
                    <div class="col-sm-1 center">
                        <a id="userscore" data-am-modal="{target: '#myModal3', closeViaDimmer: 0}" type="button"><span class="CN">玩家總賬</span><span class="EN">Player management</span></a>
                    </div>
                    <!-- <div class="col-sm-1 center">
                        <a id="openall"><span class="CN">解禁所有玩家</span><span class="EN">Unblock all players</span></a>
                    </div>
                    <div class="col-sm-1 center">
                        <a id="closeall"><span class="CN">禁用所有玩家</span><span class="EN">Disable all players</span></a>
                    </div> -->
                    <shiro:hasAnyPermissions name="registeruser:RegisterUser:unbindPhone">
                        <div class="col-sm-1 center">
                            <a id="unbindPhone1" data-am-modal="{target: '#myModal11', closeViaDimmer: 0}" type="button"><span class="CN">手機綁定</span><span class="EN">Phone lock</span></a>
                        </div>
                    </shiro:hasAnyPermissions>
                    <div class="col-sm-1 center">
                        <a id="refreshuser"><span class="CN">刷新玩家列表</span><span class="EN">Refresh</span></a>
                    </div>
                    <shiro:hasAnyPermissions name="registeruser:RegisterUser:unbind">
                        <div class="col-sm-1 center">
                            <a id="unbind" data-am-modal="{target: '#myModal9', closeViaDimmer: 0}" type="button"><span class="CN">代理解綁</span><span class="EN">Agent Unlock</span></a>
                        </div>
                    </shiro:hasAnyPermissions>
                    <shiro:hasAnyPermissions name="registeruser:RegisterUser:unbindPhone">
                        <div class="col-sm-1 center">
                            <a id="unbindPhone" data-am-modal="{target: '#myModal10', closeViaDimmer: 0}" type="button"><span class="CN">手機解綁</span><span class="EN">Phone Unlock</span></a>
                        </div>
                    </shiro:hasAnyPermissions>
                    <div class="col-sm-2 center">
                        <input type='text' class="form-control fang" id='account'  placeholder="賬號查詢" autocomplete="off"/>
                    </div>
                    <div class="col-sm-1 center">
                        <button  class="btn btn-primary" id="queryAccount"><span class="CN">確定</span><span class="EN">confirm</span></button>
                    </div>
                </div>
                <table id="maintable1" class="text-nowrap">
                </table>
            </div>
        </div>
    </div>
</div> 

<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModal">
    <div class="am-modal-dialog">
        <div class="am-modal-hd"><span class="CN">新增代理</span><span class="EN">Create Agent</span>
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="am-modal-bd">
            <div class="form-group" style="margin: 15px;">
                <div style="padding-top: 4px;float: left;">
                    <span class="CN"><b>上級代理</b></span>
                    <span class="EN"><b>Superior Agent</b></span>
                </div>
                <div style="padding-top: 4px">
                    <input class="form-control fang member" style="background-color: #d1d5dd;border-radius: 60px;float: left;color: black;font-weight: 700" readonly/>
                </div>
                <div style="padding-top: 4px;float: left;">
                    <span class="CN"><b style="color: firebrick">*</b><b>賬號</b></span>
                    <span class="EN"><b style="color: firebrick">*</b><b>Account</b></span>
                </div>
                <div style="padding-top: 4px">
                    <input class="form-control fang" id="setMemberId" autocomplete="off"/>
                </div>
                <div style="padding-top: 4px;float: left;">
                    <span class="CN"><b style="color: firebrick">*</b><b>密碼</b></span>
                    <span class="EN"><b style="color: firebrick">*</b><b>PassWord</b></span>
                </div>
                <div style="padding-top: 4px">
                    <input class="form-control fang" type="password" value="" maxlength="50" minlength="3" id="setPassWord" autocomplete="off"/>
                </div>
                <div class="row" style="margin-top:15px">
                    <div class="col-sm-3" style="padding-top: 4px;">
                        <span class="CN" style="float: left"><b style="color: firebrick">*</b><b>設定分數</b></span>
                        <span class="EN" style="float: left"><b style="color: firebrick">*</b><b>Set Score</b></span>
                    </div>
                    <div class="col-sm-5" style="padding-top: 4px;">
                        <input class="form-control fang maxvalue" style="background-color: #dc4a38;border-radius: 60px;float: left;color: white;text-align:center;font-weight: 700;" readonly/>
                    </div>
                </div>
                <div style="padding-top: 4px;">
                    <input class="form-control fang" type="text" id="newMemberScore"/>
                </div>
                <div style="padding-top: 4px;float: left;">
                    <span class="CN"><b style="color: firebrick">*</b><b>名字</b></span>
                    <span class="EN"><b style="color: firebrick">*</b><b>Name</b></span>
                </div>
                <div style="padding-top: 4px">
                    <input class="form-control fang" type="text" id="memberName" readonly/>
                </div>
                <%--<div style="padding-top: 4px;float: left;">--%>
                    <%--<span><b style="color: firebrick">*</b><b>電話</b></span>--%>
                <%--</div>--%>
                <%--<div style="padding-top: 4px">--%>
                    <%--<input class="form-control fang" id="memberMobile" readonly/>--%>
                <%--</div>--%>
                <div class="row" style="margin-top:15px">
                    <label class="control-label col-sm-3 CN"><b style="color: firebrick">*</b>權限設置:</label>
                    <label class="control-label col-sm-3 EN"><b style="color: firebrick">*</b>Permission Settings:</label>
                    <div id="right" class="col-sm-7">

                    </div>
                </div>
                <input id="userRight" class="form-control fang" style="display: none"/>
            </div>
        </div>
        <div class="row modal-footer" style="width: 100%;margin:auto;padding:1%;">
            <div class="am-u-sm-2">
                <button  class="btn btn-primary" id="confirmMember"><span class="CN">確定</span><span class="EN">confirm</span></button>
            </div>
            <div class="am-u-sm-2">
                <%--<button  class="btn btn-default">取消</button>--%>
            </div>
            <div class="am-u-sm-8">
            </div>
        </div>
    </div>
</div>

<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModal1" data-backdrop="true">
    <div class="am-modal-dialog">
        <div class="am-modal-hd"><span class="CN">新增玩家</span><span class="EN">Add Player</span>
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="am-modal-bd">
            <div class="form-group" style="margin: 15px;">
                <div style="padding-top: 4px;float: left;">
                    <span class="CN"><b>上級代理</b></span>
                    <span class="EN"><b>Superior Agent</b></span>
                </div>
                <div style="padding-top: 4px">
                    <input class="form-control fang member" style="background-color: #d1d5dd;border-radius: 60px;float: left;color: black;font-weight: 700" readonly/>
                </div>
                <div style="padding-top: 4px;float: left;">
                    <span class="CN"><b style="color: firebrick">*</b><b>賬號</b></span>
                    <span class="EN"><b style="color: firebrick">*</b><b>Account</b></span>
                </div>
                <div style="padding-top: 4px;">
                    <input class="form-control fang" id="userId" autocomplete="off" readonly/>
                    <input class="form-control fang" type="hidden" id="rowID"/>
                    <span id="desc" style="font-size: smaller;color: firebrick"></span>
                </div>

                <div style="padding-top: 4px;float: left;">
                    <span class="CN"><b style="color: firebrick">*</b><b>密碼</b></span>
                    <span class="EN"><b style="color: firebrick">*</b><b>Pass Word</b></span>
                </div>
                <div style="padding-top: 4px">
                    <input class="form-control fang" value="" type="password" maxlength="50" minlength="3" id="userpass" autocomplete="off" readonly/>
                </div>
                <div class="row" style="margin-top:15px">
                    <div class="col-sm-3" style="padding-top: 4px;">
                        <span class="CN" style="float: left"><b style="color: firebrick">*</b><b>設定分數</b></span>
                        <span class="EN" style="float: left"><b style="color: firebrick">*</b><b>Set Score</b></span>
                    </div>
                    <div class="col-sm-5" style="padding-top: 4px;">
                        <input class="form-control fang maxvalue" style="background-color: #dc4a38;border-radius: 60px;float: left;color: white;text-align:center;font-weight: 700;" readonly/>
                    </div>
                </div>
                <div style="padding-top: 4px;">
                    <input class="form-control fang" id="setUserScore"/>
                </div>
                <div style="padding-top: 4px;float: left;">
                    <span class="CN"><b style="color: firebrick">*</b><b>名字</b></span>
                    <span class="EN"><b style="color: firebrick">*</b><b>Nick Name</b></span>
                </div>
                <div style="padding-top: 4px">
                    <input class="form-control fang" id="setUserName"/>
                    <span id="descName" style="font-size: smaller;color: firebrick"></span>
                </div>
                <%--<div style="padding-top: 4px;float: left;">--%>
                    <%--<span class="CN"><b style="color: firebrick">*</b><b>電話</b></span>--%>
                    <%--<span class="EN"><b style="color: firebrick">*</b><b>Moblie Phone</b></span>--%>
                <%--</div>--%>
                <%--<div style="padding-top: 4px">--%>
                    <%--<input class="form-control fang" id="setUserMobile"/>--%>
                <%--</div>--%>
            </div>
        </div>
        <div class="row modal-footer" style="width: 100%;margin:auto;padding:1%;">
            <div class="am-u-sm-2">
                <button  class="btn btn-primary" id="registeruser"><span class="CN">確定</span><span class="EN">confirm</span></button>
            </div>
            <div class="am-u-sm-2">
                <%--<button  class="btn btn-default">取消</button>--%>
            </div>
            <div class="am-u-sm-8">
            </div>
        </div>
    </div>
</div>

<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModal2">
    <div class="am-modal-dialog" style="width: 50%">
        <div class="am-modal-hd"><span class="CN">總賬查詢</span><span class="EN">Managaemnt Inquiry</span>
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="row modal-header" style="width: 100%;margin:auto;">
            <div class="col-sm-3" style="padding-top: 14px;">
                <span style="font-size:22px;font-weight: bolder" id="accountShow2"></span>
            </div>
            <div class="col-sm-3" style="text-align: left">
                <span style="font-size:35px"><b> » </b></span>
            </div>
        </div>
        <div class="am-modal-bd">
            <div class="form-group">
                <div class="control-label col-sm-12" style="padding: 10px">
                    <label class="control-label col-sm-2" for="datetimepicker1">日期:</label>
                    <div class="col-sm-3" >
                        <a class='input-group date' id='datetimepicker1'>
                            <input type='text' class="form-control fang" id='DateBegin2' placeholder="開始日期"/>
                            <span class="input-group-addon fang">
                                <span class="glyphicon glyphicon-calendar"></span>
                            </span>
                        </a>
                    </div>
                    <label class="control-label col-sm-2" for="datetimepicker2" >到:</label>
                    <div class="col-sm-3" >
                        <a class='input-group date' id='datetimepicker2'>
                            <input type='text' class="form-control fang" id='DateEnd2' placeholder="結束日期"/>
                            <span class="input-group-addon fang">
                                <span class="glyphicon glyphicon-calendar"></span>
                            </span>
                        </a>
                    </div>
                    <input type="text" class="form-control fang" style="display: none" id="accountNeed2"/>
                    <div class="col-sm-2">
                        <button id="query2" type="button" style="margin-left:50px;" class="btn btn-primary">
                            查詢
                        </button>
                    </div>
                </div>
            </div>
            <div  style="width: 20%;">
                <input class="form-control fang" style="background-color: #dcad4d;border-radius: 60px;color: white;text-align:center;font-weight: 700;" id="TotalNetGameScore2" readonly/>
            </div>
            <table id="maintable2" class="text-nowrap">
            </table>
        </div>
    </div>
</div>

<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModal3">
    <div class="am-modal-dialog" style="width: 50%">
        <div class="am-modal-hd"><span class="CN">總賬查詢</span><span class="EN">Managaemnt Inquiry</span>
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="am-modal-bd">
            <div class="form-group">
                <div class="control-label col-sm-12" style="padding: 10px">
                    <label class="control-label col-sm-2 CN" for="datetimepicker3">日期:</label>
                    <label class="control-label col-sm-2 EN" for="datetimepicker3">Date:</label>
                    <div class="col-sm-3" >
                        <a class='input-group date' id='datetimepicker3'>
                            <input type='text' class="form-control fang" id='DateBegin3' placeholder="開始日期"/>
                            <span class="input-group-addon fang">
                                <span class="glyphicon glyphicon-calendar"></span>
                            </span>
                        </a>
                    </div>
                    <label class="control-label col-sm-2 CN" for="datetimepicker4" >到:</label>
                    <label class="control-label col-sm-2 EN" for="datetimepicker4" >To:</label>
                    <div class="col-sm-3" >
                        <a class='input-group date' id='datetimepicker4'>
                            <input type='text' class="form-control fang" id='DateEnd3' placeholder="結束日期"/>
                            <span class="input-group-addon fang">
                                <span class="glyphicon glyphicon-calendar"></span>
                            </span>
                        </a>
                    </div>
                    <div class="col-sm-2">
                        <button id="query3" type="button" style="margin-left:50px;" class="btn btn-primary">
                            <span class="CN">查詢</span><span class="EN">inquire</span>
                        </button>
                    </div>
                </div>
            </div>
            <div  style="width: 20%;">
                <input class="form-control fang" style="background-color: #dcad4d;border-radius: 60px;color: white;text-align:center;font-weight: 700;" id="TotalNetGameScore" readonly/>
            </div>
            <table id="maintable3" class="text-nowrap">
            </table>
        </div>
    </div>
</div>

<!--  --><div class="am-modal am-modal-no-btn" tabindex="-1" id="myModal4">
    <div class="am-modal-dialog" style="width: 40%">
        <div class="am-modal-hd"><span class="CN">設定分數</span><span CLASS="EN">Set Score</span>
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="row modal-header" style="width: 100%;margin:auto;">
            <div class="col-sm-4" style="padding-top: 14px;">
                <span style="font-size:22px;font-weight: bolder" id="accountShow"></span>
            </div>
            <div class="col-sm-3" style="text-align: left">
                <span style="font-size:35px"><b> » </b></span>
            </div>
        </div>
        <div class="am-modal-bd">
            <div class="form-group">
                <div class="row" style="padding-bottom: 8px;padding-left: 4%;">
                    <label class="control-label col-sm-2 CN" >當前分數:</label>
                    <label class="control-label col-sm-2 EN" >Current Score:</label>
                    <div class="col-sm-3">
                        <input class="form-control fang" style="background-color: #dcad4d;border-radius: 60px;float: left;color: white;text-align:center;font-weight: 700;" id="nowScore" readonly/>
                    </div>
                </div>
                <div class="row" style="padding-bottom: 8px;padding-left: 4%;">
                    <label class="control-label col-sm-2 CN" >設定分數:</label>
                    <label class="control-label col-sm-2 EN" >Set Score:</label>
                    <div class="col-sm-4">
                        <input class="form-control fang maxvalue" style="background-color: #dc4a38;border-radius: 60px;float: left;color: white;text-align:center;font-weight: 700;" id="maxvalue4" readonly/>
                    </div>
                </div>
                <div class="row">
                    <div class="col-sm-10" style="padding-left: 7%;">
                        <input class="form-control fang" id="tranScore" placeholder="上分為正,下分為負"/>
                    </div>
                </div>
                <div class="row" style="padding-bottom: 8px;padding-left: 4%;">
                    <label class="control-label col-sm-2 CN" >贈送分數:</label>
                    <label class="control-label col-sm-2 EN" >Presentation score:</label>
                </div>
                <div class="row">
                    <div class="col-sm-10" style="padding-left: 7%;">
                        <input class="form-control fang" id="presentScore" placeholder="贈送分數"/>
                    </div>
                </div>
            </div>
        </div>
        <div class="row modal-footer" style="width: 100%;margin:auto;">
            <div class="am-u-sm-2">
                <button class="btn btn-primary" id="confirmScore"><span class="CN">確定</span><span class="EN">confirm</span></button>
            </div>
            <div class="am-u-sm-2">
                <%--<button class="btn btn-default">取消</button>--%>
            </div>
            <div class="am-u-sm-8">
            </div>
        </div>
    </div>
</div>

<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModal44">
    <div class="am-modal-dialog" style="width: 40%">
        <div class="am-modal-hd"><span class="CN">設定分數</span><span class="EN">Set Score</span>
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="row modal-header" style="width: 100%;margin:auto;">
            <div class="col-sm-4" style="padding-top: 14px;">
                <span style="font-size:22px;font-weight: bolder" id="accountMemberShow"></span>
            </div>
            <div class="col-sm-3" style="text-align: left">
                <span style="font-size:35px"><b> » </b></span>
            </div>
        </div>
        <div class="am-modal-bd">
            <div class="form-group">
                <div class="row" style="padding-bottom: 8px;padding-left: 4%;">
                    <label class="control-label col-sm-2 CN" >當前分數:</label>
                    <label class="control-label col-sm-2 EN" >Current Score:</label>
                    <div class="col-sm-3">
                        <input class="form-control fang" style="background-color: #dcad4d;border-radius: 60px;float: left;color: white;text-align:center;font-weight: 700;" id="nowMemberScore" readonly/>
                    </div>
                </div>
                <div class="row" style="padding-bottom: 8px;padding-left: 4%;">
                    <label class="control-label col-sm-2 CN" >設定分數:</label>
                    <label class="control-label col-sm-2 EN" >Set Score:</label>
                    <div class="col-sm-4">
                        <input class="form-control fang maxvalue" style="background-color: #dc4a38;border-radius: 60px;float: left;color: white;text-align:center;font-weight: 700;" id="maxvalue44" readonly/>
                    </div>
                </div>
                <div class="row">
                    <div class="col-sm-10" style="padding-left: 7%;">
                        <input class="form-control fang" id="tranMemberScore"/>
                    </div>
                </div>
                <div class="row" style="padding-bottom: 8px;padding-left: 4%;">
                    <label class="control-label col-sm-2 CN" >贈送分數:</label>
                    <label class="control-label col-sm-2 EN" >Presentation score:</label>
                </div>
                <div class="row">
                    <div class="col-sm-10" style="padding-left: 7%;">
                        <input class="form-control fang" id="presentMemberScore" placeholder="贈送分數"/>
                    </div>
                </div>
            </div>
        </div>
        <div class="row modal-footer" style="width: 100%;margin:auto;">
            <div class="am-u-sm-2">
                <button class="btn btn-primary" id="confirmMemberScore"><span class="CN">確定</span><span class="EN">confirm</span></button>
            </div>
            <div class="am-u-sm-2">
                <%--<button class="btn btn-default">取消</button>--%>
            </div>
            <div class="am-u-sm-8">
            </div>
        </div>
    </div>
</div>

<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModal5">
    <div class="am-modal-dialog" style="width: 50%">
        <div class="am-modal-hd"><span class="CN">進分記錄</span><span class="EN">Get Score Record</span>
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="am-modal-bd">
            <div class="form-group">
                <div class="control-label col-sm-12" style="padding: 10px">
                    <label class="control-label col-sm-2 CN" for="datetimepicker5">日期:</label>
                    <label class="control-label col-sm-2 EN" for="datetimepicker5">Date:</label>
                    <div class="col-sm-3" >
                        <a class='input-group date' id='datetimepicker5'>
                            <input type='text' class="form-control fang" id='DateBegin5' placeholder="開始日期"/>
                            <span class="input-group-addon fang">
                                <span class="glyphicon glyphicon-calendar"></span>
                            </span>
                        </a>
                    </div>
                    <div class="col-sm-3" >
                        <a class='input-group date' id='datetimepicker6'>
                            <input type='text' class="form-control fang" id='DateEnd5' placeholder="結束日期"/>
                            <span class="input-group-addon fang">
                                <span class="glyphicon glyphicon-calendar"></span>
                            </span>
                        </a>
                    </div>
                    <div class="col-sm-2">
                        <select class="form-control fang" style="width: 120px;" id="transType">
                            <option class="SelectCN" value="0">請選擇</option>
                            <option class="SelectCN" value="1">上分</option>
                            <option class="SelectCN" value="2">下分</option>
                            <option class="SelectCN" value="3">紅包</option>
                            <option class="SelectCN" value="4">註冊</option>
                            <option class="SelectCN" value="5">贈送</option>
                            <option class="SelectEN" value="0">Choose</option>
                            <option class="SelectEN" value="1">Deposit</option>
                            <option class="SelectEN" value="2">Withdrawal</option>
                            <option class="SelectEN" value="3">Angpow</option>
                            <option class="SelectEN" value="4">Registration</option>
                            <option class="SelectEN" value="5">Free</option>
                        </select>
                    </div>
                    <div class="col-sm-2">
                        <button id="query5" type="button" style="margin-left:50px;" class="btn btn-primary">
                            <span class="CN">查詢</span><span class="EN">Inquire</span>
                        </button>
                    </div>
                    <input type="text" id="accountNeed" hidden>
                </div>
            </div>
            <table id="maintable5" class="text-nowrap">
            </table>
        </div>
    </div>
</div>

<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModal55">
    <div class="am-modal-dialog" style="width: 50%">
        <div class="am-modal-hd"><span class="CN">進分記錄</span><span class="EN">Get Score Record</span>
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="am-modal-bd">
            <div class="form-group">
                <div class="control-label col-sm-12" style="padding: 10px">
                    <label class="control-label col-sm-2 CN" for="datetimepicker55">日期:</label>
                    <label class="control-label col-sm-2 EN" for="datetimepicker55">Date:</label>
                    <div class="col-sm-3" >
                        <a class='input-group date' id='datetimepicker55'>
                            <input type='text' class="form-control fang" id='DateBegin55' placeholder="開始日期"/>
                            <span class="input-group-addon fang">
                                <span class="glyphicon glyphicon-calendar"></span>
                            </span>
                        </a>
                    </div>
                    <div class="col-sm-3" >
                        <a class='input-group date' id='datetimepicker65'>
                            <input type='text' class="form-control fang" id='DateEnd55' placeholder="結束日期"/>
                            <span class="input-group-addon fang">
                                <span class="glyphicon glyphicon-calendar"></span>
                            </span>
                        </a>
                    </div>
                    <div class="col-sm-2">
                        <select class="form-control fang" style="width: 120px;" id="transMemberType">
                            <option class="SelectCN" value="0">請選擇</option>
                            <option class="SelectCN" value="1">上分</option>
                            <option class="SelectCN" value="2">下分</option>
                            <option class="SelectCN" value="3">紅包</option>
                            <option class="SelectCN" value="4">註冊</option>
                            <option class="SelectCN" value="5">贈送</option>
                            <option class="SelectEN" value="0">Choose</option>
                            <option class="SelectEN" value="1">Deposit</option>
                            <option class="SelectEN" value="2">Withdrawal</option>
                            <option class="SelectEN" value="3">Angpow</option>
                            <option class="SelectEN" value="4">Registration</option>
                            <option class="SelectEN" value="5">Free</option>
                        </select>
                    </div>
                    <div class="col-sm-2">
                        <button id="query55" type="button" style="margin-left:50px;" class="btn btn-primary">
                            <span class="CN">查詢</span><span class="EN">Inquire</span>
                        </button>
                    </div>
                    <input type="text" id="accountMemberNeed" hidden>
                </div>
            </div>
            <table id="maintable55" class="text-nowrap">
            </table>
        </div>
    </div>
</div>

<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModal6">
    <div class="am-modal-dialog">
        <div class="am-modal-hd"><span class="CN">修改玩家信息</span><span class="EN">Modify Player Information</span>
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="am-modal-bd">
            <div class="form-group" style="margin: 15px;">
                <div style="padding-top: 4px;float: left;">
                    <span class="CN"><b style="color: firebrick">*</b><b>賬號</b></span>
                    <span class="EN"><b style="color: firebrick">*</b><b>Account</b></span>
                </div>
                <div style="padding-top: 4px">
                    <input class="form-control fang" id="changeAccount"/>
                    <input type="text" id="changeAccountNeed" style="display: none"/>
                    <span id="changeAccountDesc" style="font-size: smaller;color: firebrick"></span>
                </div>
                <div style="padding-top: 4px;float: left;">
                    <span class="CN"><b style="color: firebrick">*</b><b>暱稱</b></span>
                    <span class="EN"><b style="color: firebrick">*</b><b>Nick Name</b></span>
                </div>
                <div style="padding-top: 4px">
                    <input class="form-control fang" id="changeName"/>
                    <span id="changeNameDesc" style="font-size: smaller;color: firebrick"></span>
                </div>
                <%--<div style="padding-top: 4px;float: left;">--%>
                    <%--<span class="CN"><b style="color: firebrick">*</b><b>電話</b></span>--%>
                    <%--<span class="EN"><b style="color: firebrick">*</b><b>Moblie Phone</b></span>--%>
                <%--</div>--%>
                <%--<div style="padding-top: 4px">--%>
                    <%--<input class="form-control fang" id="changePhone"/>--%>
                <%--</div>--%>
            </div>
        </div>
        <div class="row modal-footer" style="width: 100%;margin:auto;padding:1%;">
            <div class="am-u-sm-2">
                <button  class="btn btn-primary" id="userChange"><span class="CN">確定</span><span class="EN">confirm</span></button>
            </div>
            <shiro:hasPermission name="registeruser:RegisterUser:modify">
                <div class="am-u-sm-8">
                    <button  class="btn btn-warning" id="modifyPass"><span class="CN">重置密碼</span><span class="EN">Reset Password</span></button>
                </div>
            </shiro:hasPermission>
        </div>
    </div>
</div>

<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModal66">
    <div class="am-modal-dialog">
        <div class="am-modal-hd"><span class="CN">修改玩家信息</span><span class="EN">Modify Player Information</span>
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="am-modal-bd">
            <div class="form-group" style="margin: 15px;">
                <div style="padding-top: 4px;float: left;">
                    <span class="CN"><b>賬號</b></span>
                    <span class="EN"><b>Account</b></span>
                </div>
                <div style="padding-top: 4px">
                    <input class="form-control fang" id="changeMemberAccount"/>
                    <input type="text" id="changeMemberNeed" style="display: none"/>
                    <span id="memberAccountDesc" style="font-size: smaller;color: firebrick"></span>
                </div>
                <div style="padding-top: 4px;float: left;">
                    <span class="CN"><b style="color: firebrick">*</b><b>暱稱</b></span>
                    <span class="EN"><b style="color: firebrick">*</b><b>Nick Name</b></span>
                </div>
                <div style="padding-top: 4px">
                    <input class="form-control fang" id="changeMemberName"/>
                    <span id="memberNameDesc" style="font-size: smaller;color: firebrick"></span>
                </div>
                <%--<div style="padding-top: 4px;float: left;">--%>
                    <%--<span class="CN"><b style="color: firebrick">*</b><b>電話</b></span>--%>
                    <%--<span class="EN"><b style="color: firebrick">*</b><b>Moblie Phone</b></span>--%>
                <%--</div>--%>
                <%--<div style="padding-top: 4px">--%>
                    <%--<input class="form-control fang" id="changeMemberPhone"/>--%>
                <%--</div>--%>
            </div>
        </div>
        <div class="row modal-footer" style="width: 100%;margin:auto;padding:1%;">
            <div class="am-u-sm-2">
                <button  class="btn btn-primary" id="memberChange"><span class="CN">確定</span><span class="EN">confirm</span></button>
            </div>
            <div class="am-u-sm-2">
                <%--<button  class="btn btn-default">取消</button>--%>
            </div>
            <div class="am-u-sm-8">
            </div>
        </div>
    </div>
</div>

<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModal7">
    <div class="am-modal-dialog" style="width: 50%">
        <div class="am-modal-hd"><span class="CN">查賬</span><span class="EN">Check Account</span>
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="am-modal-bd">
            <div class="form-group">
                <div class="control-label col-sm-12" style="padding: 10px">
                    <label class="control-label col-sm-2 CN" for="datetimepicker7">日期:</label>
                    <label class="control-label col-sm-2 EN" for="datetimepicker7">Date:</label>
                    <div class="col-sm-3" >
                        <a class='input-group date' id='datetimepicker7'>
                            <input type='text' class="form-control fang" id='DateBegin7' placeholder="開始日期"/>
                            <span class="input-group-addon fang">
                                <span class="glyphicon glyphicon-calendar"></span>
                            </span>
                        </a>
                    </div>
                    <label class="control-label col-sm-2 CN" for="datetimepicker8" >到:</label>
                    <label class="control-label col-sm-2 EN" for="datetimepicker8" >To:</label>
                    <div class="col-sm-3" >
                        <a class='input-group date' id='datetimepicker8'>
                            <input type='text' class="form-control fang" id='DateEnd7' placeholder="結束日期"/>
                            <span class="input-group-addon fang">
                                <span class="glyphicon glyphicon-calendar"></span>
                            </span>
                        </a>
                    </div>
                    <div class="col-sm-2">
                        <button id="query7" type="button" style="margin-left:50px;" class="btn btn-primary">
                            <span class="CN">查詢</span><span class="EN">Inquire</span>
                        </button>
                    </div>
                    <input type="text" id="accountEveryDayNeed" hidden/>
                </div>
            </div>
            <div  style="width: 20%;">
                <input class="form-control fang" style="background-color: #dcad4d;border-radius: 60px;color: white;text-align:center;font-weight: 700;" id="netGameWin" readonly/>
            </div>
            <table id="maintable7" class="text-nowrap">
            </table>
        </div>
    </div>
</div>


<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModal8">
    <div class="am-modal-dialog" style="width: 70%">
        <div class="am-modal-hd"><span class="CN">遊戲記錄</span><span class="EN">Game Record</span>
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="am-modal-bd">
            <div class="form-group">
                <div class="control-label col-sm-12" style="padding: 10px">
                    <label class="control-label col-sm-2 CN" for="datetimepicker9">日期:</label>
                    <label class="control-label col-sm-2 EN" for="datetimepicker9">Date:</label>
                    <div class="col-sm-3" >
                        <a class='input-group date' id='datetimepicker9'>
                            <input type='text' class="form-control fang" id='DateBegin8' placeholder="開始日期"/>
                            <span class="input-group-addon fang">
                                <span class="glyphicon glyphicon-calendar"></span>
                            </span>
                        </a>
                    </div>
                    <div class="col-sm-3" >
                        <a class='input-group date' id='datetimepicker10'>
                            <input type='text' class="form-control fang" id='DateEnd8' placeholder="結束日期"/>
                            <span class="input-group-addon fang">
                                <span class="glyphicon glyphicon-calendar"></span>
                            </span>
                        </a>
                    </div>
                    <div class="col-sm-2">
                        <select name="gamePerformances" id="gamePerformances" class="form-control fang">

                        </select>
                    </div>
                    <div class="col-sm-2">
                        <button id="query8" type="button" style="margin-left:50px;" class="btn btn-primary">
                            <span class="CN">查詢</span><span class="EN">Inquire</span>
                        </button>
                    </div>
                    <input type="text" id="gameLogNeed" hidden/>
                </div>
            </div>
            <table id="maintable8" class="text-nowrap">
            </table>
        </div>
    </div>
</div>

<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModal9" style="background: #8b9195">
    <div class="am-modal-dialog" style="width: 39%">
        <div class="am-modal-hd"><span class="CN">代理解綁</span><span class="EN">Agent Unlock</span>
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="am-modal-bd">
            <div class="am-g" style="margin:15px 15px">
                <div class="am-u-sm-4">
                    <select class="form-control fang" style="width: 100%;" id="bindType">
                        <option class="SelectCN" value="0">解綁玩家</option>
                        <option class="SelectCN" value="1">批量解綁</option>
                        <option class="SelectEN" value="0">Remove binding</option>
                        <option class="SelectEN" value="1">Unbind all</option>
                    </select>
                </div>
                <div class="am-u-sm-5">
                    <input id="bindAccount" class="form-control fang" type="text" placeholder="請輸入id"/>
                </div>
                <div class="am-u-sm-2">
                    <button id="confirmBind"  class="btn btn-warning">
                        <span class="CN">確認</span><span class="EN">Confirm</span>
                    </button>
                </div>
                <div class="am-u-sm-1">
                </div>
            </div>
        </div>
    </div>
</div>

<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModal10" style="background: #8b9195">
    <div class="am-modal-dialog" style="width: 25%">
        <div class="am-modal-hd"><span class="CN">手機解綁</span><span class="EN">Phone Unlock</span>
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="am-modal-bd">
            <div class="am-g" style="margin:15px 15px">
                <div class="am-u-sm-1">
                    &nbsp;
                </div>
                <div class="am-u-sm-8">
                    <input id="phoneAccount" class="form-control fang" type="text" placeholder="請輸入id"/>
                </div>
                <div class="am-u-sm-2">
                    <button id="confirmPhone"  class="btn btn-warning">
                        <span class="CN">確認</span><span class="EN">Confirm</span>
                    </button>
                </div>
                <div class="am-u-sm-1">
                </div>
            </div>
        </div>
    </div>
</div>

<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModal11" style="background: #8b9195">
    <div class="am-modal-dialog" style="width: 25%">
        <div class="am-modal-hd"><span class="CN">手機綁定</span><span class="EN">Phone Unlock</span>
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="am-modal-bd">
            <div class="am-g" style="margin:15px 15px">
                <div class="am-u-sm-1">
                    &nbsp;
                </div>
                <div class="am-u-sm-4">
                    <input id="phoneID" class="form-control fang" type="text" placeholder="請輸入id"/>
                </div>
                 <div class="am-u-sm-4">
                    <input id="phoneNumAccount" class="form-control fang" type="text" placeholder="請輸入绑定的号码"/>
                </div>
                <div class="am-u-sm-2">
                    <button id="confirmPhone2"  class="btn btn-warning">
                        <span class="CN">確認</span><span class="EN">Confirm</span>
                    </button>
                </div>
                <div class="am-u-sm-1">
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
<script type="text/javascript" src="${ctxStatic}/project_js/accountmanage/registeruser/registeruser.js?randomId=<%=Math.random()%>"></script>
<script type="text/javascript">
    var language = ${fns:getPrincipal().language};
    var member = "代理列表";
    var users = "玩家列表";
    if (language == 0){
        member = "代理列表";
        users = "玩家列表";
    } else if (language == 1){
        member = "Agent List";
        users = "User List";
    }
    $("#members").val('${fns:getUser().name}'+ '-'+member);
    $("#users").val('${fns:getUser().name}'+ '-'+users);
    $(".member").val('${fns:getUser().name}');
</script>
</body>
</html>
