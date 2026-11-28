/*红色条为封号玩家,绿色为至尊玩家*/
$(function () {
    //1.初始化Table
    var oTable = new TableInit();
    oTable.Init();
    getTotalData();
});
//查詢
$("#query").unbind().click(function () {
    var queryInfo = TableInit();
    queryInfo.Init();
    getTotalData();
});

//跳转页面
function toPage() {
    var pageNum = $("#pageNum").val();
    if (pageNum) {
        $('#maintable').bootstrapTable('selectPage', parseInt(pageNum));
    }
}

function getTotalData() {
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/Earnings/Earnings/queryTotalData",
        data: {begindate: $("#begindate").val(),enddate:$("#enddate").val()},
        success: function (result) {
            $("#TotalDay").text(result.TotalDay!=null?result.TotalDay:0);
            $("#TotalTax").text(result.TotalTax!=null?result.TotalTax:0);
            $("#TotalSell").text(result.TotalSell!=null?result.TotalSell:0);
            $("#TotalBuy").text(result.TotalBuy!=null?result.TotalBuy:0);
            $("#TotalEarn").text(changeNumDateFormat(result.TotalEarn!=null?result.TotalEarn:0));
        }
    });
}

//重置查詢框
$("#reset").unbind().click(function () {
    $("#begindate").val(""),
    $("#enddate").val("")
})

DatetimeBegin();
function DatetimeBegin() {
    $('#datetimepicker1').datetimepicker({
        language: 'zh-CN',//显示中文
        format: 'yyyy-mm-dd',//显示格式
        minView: "month",//設置只显示到月份
        // initialDate: new Date(),
        autoclose: true,//选中自动关闭
        todayBtn: true,//显示今日按钮
        locale: moment.locale('zh-cn')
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
DatetimeEnd();
function DatetimeEnd() {
    $('#datetimepicker2').datetimepicker({
        language: 'zh-CN',//显示中文
        format: 'yyyy-mm-dd',//显示格式
        minView: "month",//設置只显示到月份
        // initialDate: new Date(),
        autoclose: true,//选中自动关闭
        todayBtn: true,//显示今日按钮
        locale: moment.locale('zh-cn')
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

        return date.getFullYear() + "-" + month + "-" + currentDate ;
    }
}

var TableInit = function () {
    var oTableInit = new Object();
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/Earnings/Earnings/getEarnings',         //請求后台的URL（*）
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
            strictSearch: true,
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            height: 500,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "userid",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [ {
                field: 'everyDay',
                title: '日期',
                align: 'center',
                sortable : true
            }, {
                field: 'supremeTotalCoin',
                title: '昨日至尊玩家金幣',
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            }, {
                field: 'userTotalCoin',
                title: '昨日玩家金幣',
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            },{
                field: 'poolTotalCoin',
                title: '昨日水池',
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            },{
                field: 'recordSupremeTotalCoin',
                title: '今日至尊玩家金幣',
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            }, {
                field: 'recordUserTotalCoin',
                title: '今日玩家金幣',
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            },{
                field: 'recordPoolTotalCoin',
                title: '今日水池',
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            },{
                field: 'everyDayEarn',
                title: '淨收益',
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
                cellStyle:{
                    css:{"color":"#365e5c"}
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
            begindate:$("#begindate").val(),
            enddate:$("#enddate").val()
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

