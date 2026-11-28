var languageNow = 0;
var languageDate = 'zh-CN';
var exRate = 0;
var decimal = 0;
$(".EN").each(function () {
    $(this).removeClass("language-dis").addClass("language-dis")
})

$(".CN").each(function () {
    $(this).removeClass("language-dis").addClass("language-dis")
})
$.ajax({
    type: "post",
    url: ctx+ "/recordredpacket/RecordRedPacket/language",
    dataType: "json",
    success: function(data){
        languageNow = data.language;
        exRate = data.exRate;
        decimal = data.decimal;
        if (languageNow == 0){
            languageDate = 'zh-CN';
        }else if(languageNow == 1){
            languageDate = 'en';
        }
        //1.初始化Table
        var oTable = new TableInit(data.language);
        oTable.Init();
        var oTableRebate = new TableInitRebate(data.language);
        oTableRebate.Init();
        DatetimeBegin(languageDate);
        DatetimeEnd(languageDate);
        
    }
});

function DatetimeBegin(languageDate) {
    $('#datetimepicker1').datetimepicker({
        language: languageDate,//显示中文
        format: 'yyyy-mm-dd',//显示格式
        minView: "month",//設置只显示到月份
        initialDate: new Date(),
        autoclose: true,//选中自动关闭
        todayBtn: true,//显示今日按钮
        locale: moment.locale(languageDate)
    });
    //默认获取当前日期
    var today = new Date();
    var nowdate = (today.getFullYear()) + "-" + (today.getMonth() + 1) + "-" + today.getDate();
    //对日期格式进行处理
    var date = new Date(nowdate);
    var mon = date.getMonth() + 1;
    var day = date.getDate();
    var mydate = date.getFullYear() + "-" + (mon < 10 ? "0" + mon : mon) + "-" + (day < 10 ? "0" + day : day);
};

function DatetimeEnd(languageDate) {
    $('#datetimepicker2').datetimepicker({
        language: languageDate,//显示中文
        format: 'yyyy-mm-dd',//显示格式
        minView: "month",//設置只显示到月份
        initialDate: new Date(),
        autoclose: true,//选中自动关闭
        todayBtn: true,//显示今日按钮
        locale: moment.locale(languageDate)
    });
    //默认获取当前日期
    var today = new Date();
    var nowdate = (today.getFullYear()) + "-" + (today.getMonth() + 1) + "-" + today.getDate();
    //对日期格式进行处理
    var date = new Date(nowdate);
    var mon = date.getMonth() + 1;
    var day = date.getDate();
    var mydate = date.getFullYear() + "-" + (mon < 10 ? "0" + mon : mon) + "-" + (day < 10 ? "0" + day : day);
};

function toPage() {
    var pageNum = $("#pageNum").val();
    if (pageNum) {
        $('#maintable').bootstrapTable('selectPage', parseInt(pageNum));
    }
};


function DateFormatNow(value) {
    if(value==0){
        return value;
    }
    return value +"%";
}


//转换日期格式(時間戳转换为datetime格式)
function changeDateFormat(cellval) {
    var dateVal = cellval + "";
    if (cellval != null) {
        var date = new Date(parseInt(dateVal.replace("/Date(", "").replace(")/", ""), 10));
        var month = date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1;
        var currentDate = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
        var hours = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
        var minutes = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
        var seconds = date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
        return date.getFullYear() + "-" + month + "-" + currentDate + " " + hours + ":" + minutes + ":" + seconds;
    }
}

function changeDateFormat2(cellval) {
    var date = cellval*1000;
    var dateVal = date + "";
    if (cellval != null) {
        var date = new Date(parseInt(dateVal.replace("/Date(", "").replace(")/", ""), 10));
        var month = date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1;
        var currentDate = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
        var hours = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
        var minutes = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
        var seconds = date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
        return date.getFullYear() + "-" + month + "-" + currentDate + " " + hours + ":" + minutes + ":" + seconds;
    }
}

var TableInit = function (language) {
    //0繁体中文,1英语
    var title=[];
    if (language == 0){
        $("#member").attr("placeholder","分銷商");
        $("#DateBegin").attr("placeholder","開始日期");
        $("#DateEnd").attr("placeholder","開始日期");
        $("#query").html("查詢");
        $("#reset").html("重置");

        $(".EN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis")
        })
        title= ['日期時間','代理','分銷商','操作人','指定贈送玩家','發放方式','内容','總金額','縂數量','類型','紅包領取條件']
    }else if(language == 1){
        $("#member").attr("placeholder","Distributor");
        $("#DateBegin").attr("placeholder","Start Date");
        $("#DateEnd").attr("placeholder","End Date");
        $("#query").html("Inquire");
        $("#reset").html("Reset");

        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })
        title= ['Date','Agent','Distribution','Operator','Given User','Distribution Method','Description','Total Score','Total Number','Type','Collection Conditions']
    }
    var oTableInit = new Object(title);
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/recordredpacket/RecordRedPacket/recordRedPacket',         //請求后台的URL（*）
            method: 'get',                      //請求方式（*）
            toolbar: '#toolbar',                //工具按钮用哪个容器
            striped: true,                      //是否显示行间隔色
            cache: false,                       //是否使用缓存，默认为true，所以一般情况下需要設置一下这个属性（*）
            pagination: true,                   //是否显示分页（*）
            sortable: true,                     //是否启用排序
            sortOrder: "asc",                   //排序方式
            queryParams: oTableInit.queryParams,//传递参數（*）
            sidePagination: "server",           //分页方式：client客户端分页，server服务端分页（*）
            pageNumber:1,                       //初始化加载第一页，默认第一页
            pageSize: 10,                       //每页的记录行數（*）
            pageList: [10, 25, 50, 100, 1000],        //可供選擇的每页的行數（*）
            search: false,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            // strictSearch: true,
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            height: 680,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "UserId",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [{
                field: 'sendTime',
                title: title[0],
                align: 'center',
                formatter:function (value,row, index) {
                    return changeDateFormat(value);
                }
            },{
                field: 'lastMember',
                title: title[1],
                align: 'center',
            },{
                field: 'memberUser',
                title: title[2],
                align: 'center',
            },{
                field: 'sender',
                title: title[3],
                align: 'center',
            },{
                field: 'toUsers',
                title: title[4],
                align: 'center',
            },{
                field: 'areaType',
                title: title[5],
                align: 'center',
                formatter:function(value,row, index) {
                    if (languageNow == 0){
                        if (value == 0){
                            return "指定發放";
                        }else {
                            return "全局發放";
                        }
                    }else if(languageNow == 1){
                        if (value == 0){
                            return "Specify Send";
                        }else {
                            return "All Send";
                        }
                    }
                }
            },{
                field: 'title',
                title: title[6],
                align: 'center',
            },{
                field: 'amount',
                title: title[7],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            },{
                field: 'number',
                title: title[8],
                align: 'center',
            },{
                field: 'type',
                title: title[9],
                align: 'center',
                formatter:function(value,row, index) {
                    if (languageNow == 0){
                        if (value == 0){
                            return "固定";
                        }else {
                            return "隨機";
                        }
                    }else if(languageNow == 1){
                        if (value == 0){
                            return "Fixed";
                        }else {
                            return "Random";
                        }
                    }
                }
            },{
                field: 'condition',
                title: title[10],
                align: 'center',
                formatter:function(value,row, index) {
                    if (languageNow == 0){
                        if (value == 0){
                            return "不限";
                        }else {
                            return "充值";
                        }
                    }else if(languageNow == 1){
                        if (value == 0){
                            return "Unlimited";
                        }else {
                            return "Recharge";
                        }
                    }
                }
            }]
        });
    };

    //得到查詢的参數
    oTableInit.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            PageSize: params.limit,   //页面大小
            PageIndex: params.offset,  //页码
            sortOrder: params.order,//排序
            sortName:params.sort,//排序字段
            DateBegin:$("#DateBegin").val(),
            DateEnd:$("#DateEnd").val(),
            SpreaderID:$("#member").val()
        };
        return temp;
    };

    getTotalData(language);

    return oTableInit;
};

var TableInitRebate = function (language) {
    //0繁体中文,1英语
    var title=[];
    if (language == 0){
        $("#vipid").attr("placeholder","代理ID");
        $("#ratio").attr("placeholder","千分比");
        $("#week").attr("placeholder","返利周期");
        $("#examine").attr("placeholder","是否自动审核");
        $("#rebate").attr("placeholder","是否返利");
        $("#renewRebate").html("更新返利配置");
        $("#grant").html("一键发放返利");

        $(".EN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis")
        })
        title= ['日期時間','代理','分銷商','操作人','指定贈送玩家','發放方式','内容','總金額','縂數量','類型','紅包領取條件']
    }else if(language == 1){
        $("#vipid").attr("placeholder","代理ID");
        $("#ratio").attr("placeholder","千分比");
        $("#week").attr("placeholder","返利周期");
        $("#examine").attr("placeholder","是否自动审核");
        $("#rebate").attr("placeholder","是否返利");
        $("#renewRebate").html("更新返利配置");
        $("#grant").html("一键发放返利");

        $(".EN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis")
        })
        title= ['日期時間','代理','分銷商','操作人','指定贈送玩家','發放方式','内容','總金額','縂數量','類型','紅包領取條件']
    }
    var oTableInitRebate = new Object(title);
    //初始化Table
    oTableInitRebate.Init = function () {
        $('#maintable1').bootstrapTable('destroy');
        $('#maintable1').bootstrapTable({
            url:ctx+ '/recordredpacket/RecordRedPacket/recordRebateNetSales',         //請求后台的URL（*）
            method: 'get',                      //請求方式（*）
            toolbar: '#toolbar',                //工具按钮用哪个容器
            striped: true,                      //是否显示行间隔色
            cache: false,                       //是否使用缓存，默认为true，所以一般情况下需要設置一下这个属性（*）
            pagination: true,                   //是否显示分页（*）
            sortable: true,                     //是否启用排序
            sortOrder: "asc",                   //排序方式
            queryParams: oTableInitRebate.queryParams,//传递参數（*）
            sidePagination: "server",           //分页方式：client客户端分页，server服务端分页（*）
            pageNumber:1,                       //初始化加载第一页，默认第一页
            pageSize: 10,                       //每页的记录行數（*）
            pageList: [10, 25, 50, 100, 1000],        //可供選擇的每页的行數（*）
            search: false,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            // strictSearch: true,
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            height: 680,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "UserId",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [{
                field: 'reportdate',
                title: '日期',
                align: 'center',
//                formatter:function (value,row, index) {
//                    return changeDateFormat(value);
//                }
            },{
                field: 'UserID',
                title: '玩家ID',
                align: 'center',
            },{
                field: 'inscore',
                title: '进分',
                align: 'center',
            },{
                field: 'outscore',
                title: '出分',
                align: 'center',
            },{
                field: 'Rebate',
                title: '单日净销量',
                align: 'center',
            },{
                field: 'isget',
                title: '是否领取',
                align: 'center',
                formatter:function(value,row, index) {
                    if (languageNow == 0){
                        if (value == 0){
                            return "未领取";
                        }else if (value == 1){
                            return "已领取";
                        }else if (value == 2){
                            return "未发放";
                        }
                    }else if(languageNow == 1){
                        if (value == 0){
                            return "Specify Send";
                        }else {
                            return "All Send";
                        }
                    }
                }
            },{
                field: 'IsNormal',
                title: '当前销售状态',
                align: 'center',
                formatter:function(value,row, index) {
                    if (languageNow == 0){
                        if (value != 0){
                            return "异常";
                        }else {
                            return "正常";
                        }
                    }else if(languageNow == 1){
                        if (value == 0){
                            return "yes";
                        }else {
                            return "no";
                        }
                    }
                }
            },{
                field: 'button',
                title: '返利审核',
                align: 'center',
                events:operateEvents,
                formatter:AddFunctionAlty
            }]
        });
    };
    //管理按钮
    function AddFunctionAlty(value,row,index) {
        return[
            '<button id="manager" class="am-btn am-btn-success" data-am-modal="{target: \'#myModal\', closeViaDimmer: 0}" type="button" >设为正常/异常</button>'
        ].join("")
    }
    //状态判断
    window.operateEvents = {
        "click #manager":function(e,value,row,index){
        	$.ajax({
                type: "POST",  //提交方式
                url: ctx + "/recordredpacket/RecordRedPacket/setIsNormal",
                data: {UserId:row.UserID,Normal:row.IsNormal},
                success: function (data) {
                    if(data.result == 1){
                    	
                    	alert("你没有权限执行该操作");
                    }else{
                        var queryInfo = TableInitRebate(languageNow);
                        queryInfo.Init();
                    }
                }
            });
        }
    }
    //得到查詢的参數
    oTableInitRebate.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            PageSize: params.limit,   //页面大小
            PageIndex: params.offset,  //页码
            sortOrder: params.order,//排序
            sortName:params.sort,//排序字段
            SpreaderID:$("#vipid").val()
        };
        return temp;
    };

    return oTableInitRebate;
};

function getTotalData(language) {
    $.ajax({
        type: "post",
        url: ctx+ "/recordredpacket/RecordRedPacket/getTotalData",
        data: {SpreaderID:$("#member").val(),DateBegin:$("#DateBegin").val(),DateEnd:$("#DateEnd").val(),},
        dataType: "json",
        success: function(data){
            if (language == 0){
                $("#sumRedPacket").val("總金額:"+(Number(data.totalData)/Number(exRate)).toFixed(decimal))
            } else {
                $("#sumRedPacket").val("Total amount:"+(Number(data.totalData)/Number(exRate)).toFixed(decimal))
            }
        }
    });
}

function changeNumDateFormat(value) {
    var text = value + "";
    var re = /(?=(?!\b)(\d{3})+$)/g; //分割數字 1,000
    text = text.replace(re, ",");
    return text;
}

//重置
$("#reset").unbind().click(function () {
    $("#DateBegin").val("");
    $("#DateEnd").val("");
});

//查詢
$("#query").unbind().click(function () {
    //1.初始化Table
    var queryInfo = TableInit(languageNow);
    queryInfo.Init();
});

//查詢
$("#queryRebate").unbind().click(function () {
    //1.初始化Table
    var queryInfo = TableInitRebate(languageNow);
    queryInfo.Init();
});

//更新返利配置
$("#renewRebate").unbind().click(function () {
	if ($("#ratio").val() == ""){
		
		alert("返利比例不能为空");
        $("#ratio").focus();
        return;
    }
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/recordredpacket/RecordRedPacket/renewRebate",//路径
        data: {ratio:$('#ratio').val(),week:$('#week option:selected').val(),examine:$('#examine option:selected').val(),
        	rebate:$('#rebate option:selected').val()},
        success: function (result) {
        	
        	alert("操作成功");
        },
        error:function(){
        	
        	alert("操作失败");
        }
    })
});

//一键发放返利
$("#grant").unbind().click(function () {
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/recordredpacket/RecordRedPacket/grantAwardRebate",//路径
        //data: {UserID:0},
            success: function (result) {
            	
            	alert("操作成功");
            },
            error:function(){
            	
            	alert("操作失败");
            }
    })
});

