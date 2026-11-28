/*红色条为封号玩家,绿色为至尊玩家*/
$(function () {
    //1.初始化Table
    var oTable = new TableInit();
    oTable.Init();
    // getTotalData();
});
//查詢
$("#query").unbind().click(function () {
    var queryInfo = TableInit();
    queryInfo.Init();
    // getTotalData();
});

function toPage() {
    var pageNum = $("#pageNum").val();
    if (pageNum) {
        $('#maintable').bootstrapTable('selectPage', parseInt(pageNum));
    }
};


// function getTotalData() {
//     $.ajax({
//         type: "POST",  //提交方式
//         url: ctx + "/Record/RecordInOut/queryTotalData",
//         data: {begindate: $("#begindate").val(),enddate:$("#enddate").val()},
//         success: function (result) {
//             console.log(result);
//             $("#totalDay").text(result.TotalDay!=null?result.TotalDay:0);
//             $("#TotalUserNum").text(result.TotalUserNum!=null?result.TotalUserNum:0);
//             $("#TotalPay").text(result.TotalPay!=null?result.TotalPay:0);
//             $("#TotalTimes").text(result.TotalTimes!=null?result.TotalTimes:0);
//         }
//     });
// }
//重置查詢框
$("#reset").unbind().click(function () {
    $("#begindate").val(""),
    $("#enddate").val(""),
    $("#type").val("")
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

// //提示消息
// function clickautohide(i){
//     var tip = "";
//     switch(i){
//         case 1:
//             tip = "非法字符,請輸入正整數!";
//             break;
//         case 2:
//             tip = "未輸入ID号！";
//             break;
//         case 3:
//             tip = "此ID已經註冊,請使用其它ID!";
//             break;
//         case 4:
//             tip = "設置代理成功!";
//             break;
//         case 5:
//             tip = "封殺玩家賬號成功!";
//             break;
//         case 6:
//             tip = "操作失敗!";
//             break;
//         case 7:
//             tip = "封殺玩家賬號失敗!";
//             break;
//         case 8:
//             tip = "解凍玩家賬號成功!";
//             break;
//         case 9:
//             tip = "取消代理成功!";
//             break;
//         case 10:
//             tip = "設置成功!";
//             break;
//     }
//     ZENG.msgbox.show(tip, i, 3000);
// }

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

var TableInit = function () {
    var oTableInit = new Object();
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/Record/CreateSerialLog/getCreateSerialLog',         //請求后台的URL（*）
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
            height: 650,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "Createdate",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [ {
                field: 'Createdate',
                title: '生成日期',
                sortable : true,
                align: 'center',
                formatter: function (value, row, index) {
                    return changeDateFormat(value)
                }
            }, {
                field: 'type',
                title: '卡類型',
                sortable : true,
                align: 'center'
            }, {
                field: 'quantity',
                title: '生成張數',
                sortable : true,
                align: 'center'
            }, {
                field: 'coin',
                title: '金額',
                sortable : true,
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
            }, {
                field: 'userId',
                title: '操作人',
                align: 'center'
            },{
                field: 'Remark',
                title: '備註',
                align: 'center'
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
            type:$("#type option:selected").val(),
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

