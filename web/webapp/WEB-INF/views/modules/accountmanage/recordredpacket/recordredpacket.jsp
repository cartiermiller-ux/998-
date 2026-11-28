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
        padding: 12px 12px 12px 0px;
        background-color: #F8F9FA;
        border-radius: 4px;
    }
    .row-mb {
         margin-bottom: 0px;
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
    .language-dis{
        display: none;
    }
    .total{
        border-radius: 60px;
        color: white;
        width:15rem;
        text-align:center;
        font-weight: 700;
        display: inline;
    }
</style>
<body>
<div class="row">
    <div class="am-u-md-12 am-u-sm-12 row-mb">
        <div class="tpl-portlet">
            <div class="tpl-scrollable">
                <div class="form-group"  style="padding-bottom: 10px">
                    <label class="control-label col-sm-1 CN" for="member" style="padding-top: 4px;text-align: right;">分銷商:</label>
                    <label class="control-label col-sm-1 EN" for="member" style="padding-top: 4px;text-align: right;">Distributor:</label>
                    <div class="col-sm-1" style="padding-top: 4px">
                        <input type='text' class="form-control fang" id='member' placeholder="分銷商"/>
                    </div>
                    <label class="control-label col-sm-1 CN" for="datetimepicker1" style="padding-top: 4px;text-align: right;">開始日期:</label>
                    <label class="control-label col-sm-1 EN" for="datetimepicker1" style="padding-top: 4px;text-align: right;">Start Date:</label>
                    <div class="col-sm-2" style="padding-top: 4px">
                        <a class='input-group date' id='datetimepicker1'>
                            <input type='text' class="form-control fang" id='DateBegin' placeholder="開始日期"/>
                            <span class="input-group-addon fang">
                                <span class="glyphicon glyphicon-calendar"></span>
                            </span>
                        </a>
                    </div>
                    <label class="control-label col-sm-1 CN" for="datetimepicker2" style="padding-top: 4px;text-align: right;">結束日期:</label>
                    <label class="control-label col-sm-1 EN" for="datetimepicker2" style="padding-top: 4px;text-align: right;">End Date:</label>
                    <div class="col-sm-2" style="padding-top: 4px">
                        <a class='input-group date' id='datetimepicker2'>
                            <input type='text' class="form-control fang" id='DateEnd' placeholder="結束日期"/>
                            <span class="input-group-addon fang">
                                <span class="glyphicon glyphicon-calendar"></span>
                            </span>
                        </a>
                    </div>
                    <div class="col-sm-3">
                        <button id="query" type="button" class="btn btn-primary">
                            查詢
                        </button>
                        <button id="reset" type="button" style="margin-left:50px;" class="btn btn-primary">
                            重置
                        </button>
                    </div>
                    <div class="col-sm-1">
                    </div>
                </div>
                <div style="padding-top: 40px">
                    <input class="form-control fang total" type="text" id="sumRedPacket" style="background-color: #f29b1a;" readonly>
                </div>
                <table id="maintable" class="text-nowrap">
                </table>
            </div>
        </div>
    </div>
            
        <div class="am-u-md-12 am-u-sm-12 row-mb">
        <div class="tpl-portlet">
            <div class="tpl-scrollable">
            
    						
                    	
                <div class="form-group"  style="padding-bottom: 10px">
                	<label class="control-label col-sm-2 CN" for="vipid" style="padding-top: 4px;text-align: right;">代理ID:</label>
     				<label class="control-label col-sm-1 EN" for="vipid" style="padding-top: 4px;text-align: right;">VIP ID:</label>
                    <div class="col-sm-1" style="padding-top: 4px">
                        <input type='text' class="form-control fang" id='vipid' placeholder="代理ID"/>
                    </div>
                    <div class="col-sm-1">
                        <button id="queryRebate" type="button" class="btn btn-primary">
                            查詢
                       	</button>
                	</div>
                	<div class="col-sm-12">
                        
                	</div>
                    <label class="control-label col-sm-2 CN" for="ratio" style="padding-top: 4px;text-align: right;">返利比例(千分比):</label>
                    <label class="control-label col-sm-1 EN" for="ratio" style="padding-top: 4px;text-align: right;">Rebate ratio:</label>
                    <div class="col-sm-1" style="padding-top: 4px">
                        <input type='text' class="form-control fang" id='ratio' placeholder="修改返利比例千分比"/>
                    </div>
                    <label class="control-label col-sm-1 CN" for="week">返利周期:</label>
                    <label class="control-label col-sm-1 EN" for="week">Rebate Week:</label>
                    <div class="controls col-sm-1">
                        <select id="week" class="input-xlarge form-control">
							<option value="0">每日</option>
							<option value="1">每旬</option>
                        </select>
                    </div>
                    <label class="control-label col-sm-1 CN" for="examine">是否自动审核:</label>
                    <label class="control-label col-sm-1 EN" for="examine">Is Examine:</label>
                    <div class="controls col-sm-1">
                        <select id="examine" class="input-xlarge form-control">
							<option value="0">否</option>
							<option value="1">是</option>
                        </select>
                    </div>
                    <label class="control-label col-sm-1 CN" for="rebate">是否返利:</label>
                    <label class="control-label col-sm-1 EN" for="rebate">Is Rebate:</label>
                    <div class="controls col-sm-1">
                        <select id="rebate" class="input-xlarge form-control">
							<option value="0">是</option>
							<option value="1">否</option>
                        </select>
                    </div>
                    <div class="col-sm-3">
                        <button id="renewRebate" type="button" style="margin-left:50px;" class="btn btn-primary">
                            更新返利配置
                        </button>
                        <button id="grant" type="button" style="margin-left:50px;" class="btn btn-primary">
                            一键发放返利
                        </button>
                    </div>
                    <div class="col-sm-1">
                    </div>
                </div>
                <table id="maintable1" class="text-nowrap">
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
<script type="text/javascript" src="${ctxStatic}/amazeui/lib/mustache.js"></script>
<script type="text/javascript" src="${ctxStatic}/amazeui/zeroModal.js"></script>
<script type="text/javascript" src="${ctxStatic}/bootstraptable/bootstrap-table.js"></script>
<script type="text/javascript" src="${ctxStatic}/bootstraptable/locale/bootstrap-table-zh-CN.min.js"></script>
<script type="text/javascript" src="${ctxStatic}/simpleAlert/js/simpleAlert.js"></script>
<script type="text/javascript" src="${ctxStatic}/msgbox/msgbox.js"></script>
<script type="text/javascript" src="${ctxStatic}/bootstrap-datetimepicker/moment-with-locales.js"></script>
<script type="text/javascript" src="${ctxStatic}/bootstrap-datetimepicker/bootstrap-datetimepicker.min.js"></script>
<script type="text/javascript" src="${ctxStatic}/bootstrap-datetimepicker/bootstrap-datetimepicker.zh-CN.js"></script>
<script type="text/javascript" src="${ctxStatic}/project_js/accountmanage/recordredpacket/recordredpacket.js?randomId=<%=Math.random()%>"></script>
</body>
</html>
