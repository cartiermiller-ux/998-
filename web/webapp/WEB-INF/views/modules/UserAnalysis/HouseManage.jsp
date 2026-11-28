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
    <link rel="stylesheet" href="${ctxStatic}/bootstrap-3/css/bootstrap-switch.min.css">
    <%--<link rel="stylesheet" href="${ctxStatic}/rangeslider/css/main.css">--%>
    <link rel="stylesheet" href="${ctxStatic}/rangeslider/css/rangeslider.css">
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
    .fang {
        border-radius: 6px;
        background: #ffffff;
        border:0px solid;
        color: #818183;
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
    .panel-body{
        background-color: #f8f9fa;
        border-radius: 6px;
    }
    .panel{
        background-color: #363636;
        border: 0px solid ;
        border-radius: 6px;
        box-shadow: 3px 3px 3px 3px #e8e8e8;
    }
    .text-red{
        color:red;
    }
    .am-btn {
        width:100%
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
                <span class="CN" style="text-align: center;line-height: 25px">房間詳情</span><span class="EN" style="text-align: center;line-height: 25px">Room Details</span>
            </div>
            <div class="control-label" style="padding-top: 4px;float: left">
                <select class="form-control fang" style="width: 120px;display: inline-block" id="homeChange">

                </select>
                <button  id="updateText" type="button" style="margin-left:50px;" class="btn btn-primary">
                    更新配置
                </button>
           <!-- <shiro:hasPermission name="userAnalysis:HouseManage:close">
                <button id="closeServer" type="button" style="margin-left:5px;" class="btn btn-primary" data-toggle="modal" data-target="#myModal6">
                    一鍵關服
                </button>
            </shiro:hasPermission>-->
            </div>
            <div class="tpl-scrollable">
                <table id="maintable">
                </table>
            </div>
        </div>
    </div>
</div>


<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModal1">
    <div class="am-modal-dialog">
        <span class="Game-Name" style="color: #7f7474;font-size: 5px;"></span>
        <div class="am-modal-hd"><span class="CN">血池控制</span><span class="EN">Stack Control</span>
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="am-modal-bd">
            <div class="am-g">
                <div class="am-u-sm-12">
                    <div class="col-sm-1">
                    </div>
                    <div class="col-sm-10">
                        <div style="height:76px;">
                            <div class="parentCls">
                                <span class="CN" style="font-size: 1px"><b style="color: #ca4040">血池1:</b>請輸入控制分數,正為放水,負为抽水</span>
                                <span class="EN" style="font-size: 1px"><b style="color: #ca4040">Stock1:</b>Please enter the control score, Positive number increase Stock,Negative number decrease Stock.</span>
                                <input id="PoolChangeNum1" class="form-control fang inputElem" type="text"  placeholder="請輸入控制分數" />
                                <div id="fixval11" style="color: blue;font-size: 20px"></div>
                            </div>
                        </div>
                    </div>
                    <div class="col-sm-1">
                    </div>
                </div>
            </div>
            <div class="am-g">
                <div class="am-u-sm-12">
                    <div class="col-sm-1">
                    </div>
                    <div class="col-sm-10">
                        <div style="height:76px;">
                            <div class="parentCls">
                                <span class="CN" style="font-size: 1px"><b style="color: #ca4040">血池2:</b>請輸入控制分數,正為放水,負为抽水</span>
                                <span class="EN" style="font-size: 1px"><b style="color: #ca4040">Stock2:</b>Please enter the control score, Positive number increase Stock,Negative number decrease Stock.</span>
                                <input id="PoolChangeNum2" class="form-control fang inputElem1" type="text"  placeholder="請輸入控制分數" />
                                <div id="fixval22" style="color: blue;font-size: 20px"></div>
                            </div>
                        </div>
                    </div>
                    <div class="col-sm-1">
                    </div>
                </div>
            </div>
            <div class="am-g">
                <div class="am-u-sm-12">
                    <div class="col-sm-1">
                    </div>
                    <div class="col-sm-10">
                        <div style="height:76px;">
                            <div class="parentCls">
                                <span class="CN" style="font-size: 1px"><b style="color: #ca4040">血池3:</b>請輸入控制分數,正為放水,負为抽水</span>
                                <span class="EN" style="font-size: 1px"><b style="color: #ca4040">Stock3:</b>Please enter the control score, Positive number increase Stock,Negative number decrease Stock.</span>
                                <input id="PoolChangeNum3" class="form-control fang inputElem2" type="text"  placeholder="請輸入控制分數" />
                                <div id="fixval33" style="color: blue;font-size: 20px"></div>
                            </div>
                        </div>
                    </div>
                    <div class="col-sm-1">
                    </div>
                </div>
            </div>
            <div class="am-g">
                <button id="makeSure1" class="btn btn-primary">确 定</button>
                <button id="cancel1" class="btn" data-am-modal-close>取 消</button>
            </div>
        </div>
    </div>
</div>


<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModal2">
    <div class="am-modal-dialog" style="width: 90%;">
        <span class="Game-Name" style="color: #7f7474;font-size: 5px;"></span>
        <div class="am-modal-hd"><span class="CN">血池控制歷史</span><span class="EN">Stock Operation Record</span>
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="am-modal-bd" style="margin-top: 20px;">
            <div class="tpl-scrollable">
                <table id="poolControlHistory">
                </table>
            </div>
        </div>
    </div>
</div>

<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModal3">
    <div class="am-modal-dialog" style="width: 98%;">
        <span class="Game-Name" style="color: #7f7474;font-size: 5px;"></span>
        <div class="am-modal-hd"><span class="CN">血池變化</span><span class="EN">Stock Change Record</span>
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="am-modal-bd" style="margin-top: 20px;">
            <div class="am-g">
                <div class="col-sm-2" style="padding-top: 4px">
                    <a class='input-group date' id='datetimepicker1'>
                        <input type='text' class="form-control fang" id='begindate' placeholder="日期查詢"/>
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
            <div class="am-g">
                <div class="col-sm-8" style="padding-top: 4px">
                    <div id="PoolChangeNumInfo" style="height: 300px;width: 100%">
                    </div>
                </div>
                <div class="col-sm-4" style="margin-top: -5%;">
                    <div class="tpl-scrollable">
                        <table id="poolChangeHistory">
                        </table>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModal4">
    <div class="am-modal-dialog" style="width: 90%;">
        <span class="Game-Name" style="color: #7f7474;font-size: 5px;"></span>
        <div class="am-modal-hd"><span class="CN">歷史吞吐</span><span class="EN">Room Eat/Spit Record</span>
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="am-modal-bd">
            <div class="tpl-scrollable">
                <table id="ThroughputHistoryModal">
                </table>
            </div>
        </div>
    </div>
</div>

<div class="am-modal am-modal-no-btn" tabindex="-1" id="myModal5">
    <div class="am-modal-dialog" style="width: 90%;">
        <span class="Game-Name" style="color: #7f7474;font-size: 5px;"></span>
        <div class="am-modal-hd"><span class="CN">修改配置</span><span class="EN">Change Room Setting</span>
            <a href="javascript: void(0)" class="am-close am-close-spin" data-am-modal-close style="font-size: 30px">&times;</a>
        </div>
        <div class="am-modal-bd">
            <div class="panel">
                <div class="panel-body">
                    <div class="am-g">
                        <div class="am-u-sm-2" style="padding-top: 4px">
                            <label class="control-label CN">新手點控開關:</label>
                            <label class="control-label EN">Novice Cheating Switch:</label>
                        </div>
                        <div class="am-u-sm-1" style="padding-top: 4px">
                            <input id="switchOnOff" type="checkbox" checked style="background: #414141">
                        </div>
                        <div class="am-u-sm-1" style="padding-top: 4px">
                            <label class="control-label CN">稅率:</label>
                            <label class="control-label EN">Tax Rate:</label>
                        </div>
                        <div class="am-u-sm-8" style="padding-top: 4px">
                            <div  id="js-change-value" style="padding-top: 5px;">
                                <input id="ModifyTaxBalance" type="range" min="0" max="10000" data-rangeslider>
                                <input id="ModifyNumber" type="text" style="background: #ffffff;margin-top: 10px" placeholder="請輸入正整數(0-10000)">
                                <button class="btn btn-primary" style="margin-top: 10px">確定</button>
                                <output style="display:inline;margin-left: 20px"></output>
                                <span style="margin-left: 20px;position: relative;top: 3px;"></span>
                            </div>
                        </div>
                    </div>
                    <div class="am-g">
                        <div class="am-u-sm-2" style="padding-top: 4px">
                            <label class="control-label CN">血池平衡值:</label>
                            <label class="control-label EN">Stock Middle Line:</label>
                        </div>
                        <div class="am-u-sm-4" style="padding-top: 4px">
                            <div class="am-g" style="margin-top:0;">
                                <div class="am-u-sm-4" >
                                    <label class="CN">當前值: </label>
                                    <label class="EN">Current Value: </label>
                                </div>
                                <div class="am-u-sm-8" >
                                    <input id="PoolBalanceNow" class="am-form-field fang" type="text" disabled style="background: #ffffff">
                                </div>
                            </div>
                            <div class="am-g">
                                <div class="am-u-sm-4" >
                                    <label class="CN">修改值: </label>
                                    <label class="EN">Modify Value: </label>
                                </div>
                                <div class="am-u-sm-8" >
                                    <div class="am-g" style="margin-top: 0px">
                                        <div class="am-u-sm-8" >
                                            <input id="PoolBalanceChange" class="am-form-field fang inputElem1" type="text" style="background: #FFFFFF" placeholder="請輸入正整數修改值">
                                            <div id="fixval1" style="color: blue;font-size: 20px"></div>
                                        </div>
                                        <div class="am-u-sm-4" >
                                            <button id="ModifyPoolBalance" class="btn btn-primary">修改</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="am-u-sm-2" style="padding-top: 4px">
                            <label class="control-label CN">中線係數:</label>
                            <label class="control-label EN">Midline Coefficient:</label>
                        </div>
                        <div class="am-u-sm-4" style="padding-top: 4px">
                            <div class="am-g" style="margin-top:0;">
                                <div class="am-u-sm-4" >
                                    <label class="CN">當前值: </label>
                                    <label class="EN">Current Value: </label>
                                </div>
                                <div class="am-u-sm-8" >
                                    <input id="PoolMiddleLineNow" class="am-form-field fang" type="text" disabled style="background: #FFFFFF">
                                </div>
                            </div>
                            <div class="am-g">
                                <div class="am-u-sm-4" >
                                    <label class="CN">修改值: </label>
                                    <label class="EN">Modify Value: </label>
                                </div>
                                <div class="am-u-sm-8" >
                                    <div class="am-g" style="margin-top: 0px">
                                        <div class="am-u-sm-8" >
                                            <input id="ModifyPoolMiddleLine" class="am-form-field fang inputElem2" type="text" style="background: #FFFFFF" placeholder="請輸入正整數修改值">
                                            <div id="fixval2" style="color: blue;font-size: 20px"></div>
                                        </div>
                                        <div class="am-u-sm-4" >
                                            <button id="ModifyPoolLine" class="btn btn-primary">修改</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>



<div class="modal fade" id="myModal6" tabindex="-1" role="dialog" aria-labelledby="myModalLabel" >
    <div class="modal-dialog" role="document" style="width: 20%">
        <div class="modal-content">
            <div class="modal-header">
                <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                    <span aria-hidden="true">×</span>
                </button>
                <h4 class="modal-title" id="myModalLabel"></h4>
            </div>
            <div class="modal-body">
                <p class="CN">確認關閉服務器碼？</p>
                <p class="EN">Confirm to close the server？</p>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-primary" data-dismiss="modal">取消</button>
                <button id="offServer" type="button" class="btn btn-warning">確認</button>
            </div>
        </div>
    </div>
</div>

<input id="ServerId" type="text" style="display: none">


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
<script type="text/javascript" src="${ctxStatic}/echarts/echarts.common.min.js"></script>
<script type="text/javascript" src="${ctxStatic}/bootstrap-datetimepicker/moment-with-locales.js"></script>
<script type="text/javascript" src="${ctxStatic}/bootstrap-datetimepicker/bootstrap-datetimepicker.min.js"></script>
<script type="text/javascript" src="${ctxStatic}/bootstrap-datetimepicker/bootstrap-datetimepicker.zh-CN.js"></script>
<script type="text/javascript" src="${ctxStatic}/bootstrap-3/js/bootstrap-switch.min.js"></script>
<script type="text/javascript" src="${ctxStatic}/rangeslider/js/rangeslider.min.js"></script>
<script type="text/javascript" src="${ctxStatic}/project_js/HouseManage.js?randomId=<%=Math.random()%>"></script>
</body>
</html>
