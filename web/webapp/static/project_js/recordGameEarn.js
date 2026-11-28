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
    url: ctx+ "/RecordGame/RecordGameEarn/language",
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
        DatetimeBegin(languageDate);
        DatetimeEnd(languageDate);
    }
});

//查詢
$("#query").unbind().click(function () {
    var queryInfo = TableInit(languageDate);
    queryInfo.Init();
});

function toPage() {
    var pageNum = $("#pageNum").val();
    if (pageNum) {
        $('#maintable').bootstrapTable('selectPage', parseInt(pageNum));
    }
};

//重置查詢框
$("#reset").unbind().click(function () {
    $("#begindate").val("");
    $("#enddate").val("");
})

function DatetimeBegin(languageDate) {
    $('#datetimepicker1').datetimepicker({
        language: languageDate,//显示中文
        format: 'yyyy-mm-dd',//显示格式
        minView: "month",//設置只显示到月份
        // initialDate: new Date(),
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
    // document.getElementById("begindate").value = mydate;
}

function DatetimeEnd(languageDate) {
    $('#datetimepicker2').datetimepicker({
        language: languageDate,//显示中文
        format: 'yyyy-mm-dd',//显示格式
        minView: "month",//設置只显示到月份
        // initialDate: new Date(),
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

        return date.getFullYear() + "-" + month + "-" + currentDate + " "+ hours + ":" + minutes;
    }
}

var TableInit = function (language) {
    //0繁体中文,1英语
    var title=[];
    if (language == 0){
        $("#query").html("查詢");
        $("#reset").html("重置");
        $("#begindate").html("開始日期");
        $("#enddate").html("結束日期");

        $(".EN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis")
        })
        title= ['日期','點控净輸贏','剩餘點控任务(赢)','剩餘點控任务(输)','新玩家總點控任务','新玩家點控人數','实时總赢分','當日總税收','实时總下注','实时總赢分-实时總下注','每日回收率'];
    }else if(language == 1){
        $("#query").html("Inquire");
        $("#reset").html("Reset");
        $("#begindate").html("Start Date");
        $("#enddate").html("End Date");

        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })
        title= ['Date','Cheating Net Score','Remaining Cheating Score(Win)','Remaining Cheating Score(Lose)','Novice Total Cheating Task Score','Novice Total Player','Real-time Win Score'
                ,'Total Tax','Total Defray','Total Win Score-Total Defray','Daily Recovery Rate'];
    }
    var oTableInit = new Object(title);
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/RecordGame/RecordGameEarn/queryGameRecoud',         //請求后台的URL（*）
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
            strictSearch: true,
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            height: 650,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "everyDay",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [  {
                field: 'everyDay',
                title: title[0],
                align: 'center'
            },{
                field: 'WinLoseControl',
                title: title[1],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            },{
                field: 'SumScore',
                title: title[2],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            },{
                field: 'SurplusScore',
                title: title[3],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            },{
                field: 'CountScore',
                title: title[4],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            },{
                field: 'Count',
                title: title[5],
                align: 'center',
            },{
                field: 'everyDayWinLose',
                title: title[6],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            },{
                field: 'totalTodayTax',
                title: title[7],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            },{
                field: 'everyDayDefray',
                title: title[8],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            }, {
                field: 'subtract',
                title: title[9],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            }, {
                field: 'everyDayRec',
                title: title[10],
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDate(value)
                }
            }]
        });
    };

    //得到查詢的参數
    oTableInit.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            PageSize: params.limit,   //页面大小
            PageIndex: params.offset,  //页码
            begindate:$("#begindate").val(),
            enddate:$("#enddate").val(),
            sortOrder: params.order,//排序
            sortName:params.sort//排序字段
    };
        return temp;
    };
    return oTableInit;
};

function changeNumDateFormat(value) {
    if(value == null || value ==""){
        value= 0;
    }
    var text = value + "";
    var re=/(?=(?!\b)(\d{3})+$)/g; //分割數字 1,000
    text = text.replace(re,",");
    return text;
}
function DateFormatNow(value) {
    value = value;
    return (value*100).toFixed() +"%";
}
function changeNumDate(value) {
    if(value == null || value == ""){
        value = 0;
    }
    var text = (value * 100).toFixed(2) + "%";
    return text;
}

// totalDataTax();
// function totalDataTax() {
//
//     $.ajax({
//         type: "POST",  //提交方式
//         url: ctx + "/RecordGame/RecordGameEarn/queryTax",
//         success: function (result) {
//             var time = [];
//             var tax = [];
//             for(var i=result.length-1;i>=0;i--){
//                 time.push(result[i].everyDay);
//                 tax.push((result[i].reclaim*100).toFixed(2))
//             }
//             DataLine(time,tax);
//         }
//     });
// }
//
//
// function DataLine(time,tax) {
//     var myChartTotal = echarts.init(document.getElementById('top1'));
//     var optionTotal = {
//         title: {
//             text:"回收率走势(天)",
//             textStyle:{
//                 //文字颜色
//                 color:'#7658b9',
//             }
//         },
//         tooltip : {
//             trigger: 'axis',
//             position:function(p){ //其中p为当前鼠标的位置
//                 return [p[0] + 10, p[1] - 10];
//             },
//             extraCssText:'width:200px;height:150px;background:#7658b9;',
//             formatter: "{a} <br/>{b}: {c} %" // 这里是鼠标移上去的显示數据
//         },
//         legend: {
//             data:['回收率'],
//             textStyle: {
//                 color: '#7658b9'
//             }
//         },
//         grid: {
//             left: '2%',
//             right: '10%',
//             bottom: '3%',
//             containLabel: true
//         },
//         xAxis:  {
//             type: 'category',
//             boundaryGap: false,
//             data: time,
//             axisLine:{
//                 lineStyle:{
//                     color:'#7658b9',
//                 }
//             },
//         },
//         yAxis: {
//             type: 'value',
//             axisLine:{
//                 lineStyle:{
//                     color:'#7658b9',
//                 }
//             },
//             splitLine:{
//                 show:true,
//                 lineStyle:{
//                     color:'#7658b9',
//                 }
//             }
//         },
//         series: [
//             {
//                 name:'回收率',
//                 type:'line',
//                 data:tax,
//                 itemStyle:{
//                     normal:{
//                         lineStyle:{
//                             width:2,
//                             type:'solid'  //'dotted'虚线 'solid'实线
//                         },
//                     }
//                 },
//
//                 smooth: true
//             }
//         ]
//     };
//     myChartTotal.setOption(optionTotal);
// }

