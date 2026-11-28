/*红色条为封号玩家,绿色为至尊玩家*/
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
    url: ctx+ "/compdaily/CompDaily/language",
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
        getTotalDate(languageNow);
        DatetimeBegin(languageDate);
        DatetimeEnd(languageDate);
    }
});

$("#query").unbind().click(function () {
    var oTable = new TableInit(languageNow);
    oTable.Init();
    getTotalDate(languageNow);
});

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
    // document.getElementById("enddate").value = mydate;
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
    // document.getElementById("enddate").value = mydate;
};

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

function getTotalDate(language) {
    $.ajax({
        type: "post",
        url: ctx+ "/compdaily/CompDaily/getTotalData",
        data: {SpreaderID:$("#member").val(),BeginDate:$("#DateBegin").val(),EndDate:$("#DateEnd").val()},
        dataType: "json",
        success: function(data){
            if (language == 0){
                $("#UpScore").val("總上分:"+(Number(data.UpScore)/Number(exRate)).toFixed(decimal))
                $("#DownScore").val("總下分:"+(Number(data.DownScore)/Number(exRate)).toFixed(decimal))
                $("#NetGameScore").val("總增減:"+(Number(data.NetGameScore)/Number(exRate)).toFixed(decimal))
                $("#PreScore").val("總贈送:"+(Number(data.PreScore)/Number(exRate)).toFixed(decimal))
            } else {
                $("#UpScore").val("Total Deposit:"+(Number(data.UpScore)/Number(exRate)).toFixed(decimal))
                $("#DownScore").val("Total Withdrawal:"+(Number(data.DownScore)/Number(exRate)).toFixed(decimal))
                $("#NetGameScore").val("Total WinLose:"+(Number(data.NetGameScore)/Number(exRate)).toFixed(decimal))
                $("#PreScore").val("Gift Score:"+(Number(data.PreScore)/Number(exRate)).toFixed(decimal))
            }
        }
    });
}

var TableInit = function (language) {
    //0繁体中文,1英语
    var title=[];
    if (language == 0){
        $("#member").attr("placeholder","分銷商");
        $("#query").html("查詢");
        $("#reset").html("重置");

        $(".EN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis")
        })
        title= ['時間','代理商','分銷商','總人數','註冊人數','登錄人數','遊戲人數','登錄未遊戲人數','充值人數','付費率','充值次數','註冊充值人數','歷史充值人數','首充人數','增減','消耗',"贈送分數"]
    }else if(language == 1){
        $("#member").attr("placeholder","Distributor");
        $("#query").html("Inquire");
        $("#reset").html("Reset");

        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })
        title= ['Date','Agent','Distribution','Total User Number','Registered Number','Login Number','Player Number','Login Number(No Game)','Recharge Number','Payment Rate','Recharges Times',
            'Register Recharges','Historical Recharge User','First Charge User','Increase/Decrease','Consumption','Gift Score']
    }
    var oTableInit = new Object(title);
    var h = $(window).height()-180;
    if (h < 200){
        h = 200;
    }
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/compdaily/CompDaily/queryDailyRecord',         //請求后台的URL（*）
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
            pageSize: 25,                       //每页的记录行數（*）
            pageList: [25, 50, 100, 1000],        //可供選擇的每页的行數（*）
            search: false,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            // strictSearch: true,
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            height: h,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "UserId",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [{
                field: 'CollectDate',
                title: title[0],//時間
                align: 'center',
            },{
                field: 'LastSpreadID',
                title: title[1],//代理商
                align: 'center',
            },{
                field: 'SpreadID',
                title: title[2],//分銷商
                align: 'center',
            },{
                field: 'TotalRegister',
                title: title[3],//總人數
                align: 'center',
            },{
                field: 'TodayRegister',
                title: title[4],//註冊人數
                align: 'center',
            },{
                field: 'TodayLogon',
                title: title[5],//登錄人數
                align: 'center',
            },{
                field: 'TodayGame',
                title: title[6],//遊戲人數
                align: 'center',
            },{
                field: 'NoGame',
                title: title[7],//登錄未遊戲人數
                align: 'center',
            },{
                field: 'UpUser',
                title: title[8],//充值人數
                align: 'center',
            },{
                field: 'RechargeRate',
                title: title[9],//付費率
                align: 'center',
            },{
                field: 'UpCount',
                title: title[10],//充值次數
                align: 'center',
            },{
                field: 'RegisterUp',
                title: title[11],//註冊充值人數
                align: 'center',
            },{
                field: 'OldUpUser',
                title: title[12],//歷史充值人數
                align: 'center',
            },{
                field: 'FirstUp',
                title: title[13],//首充人數
                align: 'center',
            },{
                field: 'UP',
                title: 'UP',
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            },{
                field: 'DOWN',
                title: 'DOWN',
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            },{
                field: 'NetGameScore',
                title: title[14],//增減
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            },
            // ,{
            //     field: 'noticeDate',
            //     title: title[15],//消耗
            //     align: 'center',
            // }
            {
                field: 'PresentScore',
                title: title[16],//贈送分
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            }
            ]
        });
    };

    //得到查詢的参數
    oTableInit.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            PageSize: params.limit,   //页面大小
            PageIndex: params.offset,  //页码
            sortOrder: params.order,//排序
            sortName:params.sort,//排序字段
            BeginDate:$("#DateBegin").val(),
            EndDate:$("#DateEnd").val(),
            SpreaderID:$("#member").val()
        };
        return temp;
    };
    return oTableInit;
};


function changeNumDateFormat(value) {
    var text = value + "";
    var re=/(?=(?!\b)(\d{3})+$)/g; //分割數字 1,000
    text = text.replace(re,",");
    return text;
}




