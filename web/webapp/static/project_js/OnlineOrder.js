
$(function () {
    //1.初始化Table
    var oTable = new TableInit();
    oTable.Init();

});
//查詢
$("#query").unbind().click(function () {
    var queryInfo = TableInit();
    queryInfo.Init();
});

//重置查詢框
$("#reset").unbind().click(function () {
    $("#userid").val("");
    $("#NickName").val("");
    $("#orderID").val("");
});

function toPage() {
    var pageNum = $("#pageNum").val();
    if (pageNum) {
        $('#maintable').bootstrapTable('selectPage', parseInt(pageNum));
    }
};

//提示消息
function clickautohide(i){
    var tip = "";
    switch(i){
        case 1:
            tip = "非法字符,請輸入正整數!";
            break;
        case 2:
            tip = "未輸入ID号！";
            break;
        case 3:
            tip = "此ID已經註冊,請使用其它ID!";
            break;
        case 4:
            tip = "設置代理成功!";
            break;
        case 5:
            tip = "封殺玩家賬號成功!";
            break;
        case 6:
            tip = "操作失敗!";
            break;
    }
    ZENG.msgbox.show(tip, i, 3000);
}

var TableInit = function () {
    var oTableInit = new Object();
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/onlineorder/onlineorder/getOnlineOrderInfo',         //請求后台的URL（*）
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
            uniqueId: "userId",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            // rowStyle: function (row, index) {
            //     // var style = "";
            //     // if(row.Level == 5){
            //     //     style='success';
            //     // }else if(row.BanUser == 1){
            //     //     style='danger';
            //     // }
            //     // return { classes: style }
            // },
            columns: [ {
                field: 'userId',
                title: '玩家ID',
                align: 'center'
            }, {
                field: 'accounts',
                title: '玩家暱稱',
                align: 'center'
            }, {
                field: 'orderID',
                title: '訂單號',
                align: 'center',
                cellStyle:{
                    css:{"color":"blue"}
                }
            }, {
                field: 'orderStatus',
                title: '訂單狀態',
                sortable : true,
                align: 'center'
            }, {
                field: 'orderAmount',
                title: '充值檔次',
                sortable : true,
                align: 'center'
            }, {
                field: 'payAmount',
                title: '實付金額',
                sortable : true,
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            },{
                field: 'coin',
                title: '充值金幣',
                sortable : true,
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            },{
                field: 'orderDate',
                title: '充值時間',
                align: 'center',
                formatter: function (value, row, index) {
                    return changeDateFormat(value)
                }

            }]
        });
        // $('#maintable').bootstrapTable('hideColumn', 'Level');
        // $('#maintable').bootstrapTable('hideColumn', 'BanUser');
    };

    //得到查詢的参數
    oTableInit.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            PageSize: params.limit,   //页面大小
            PageIndex: params.offset,  //页码
            OrderBy:' order by ApplyDate desc ',
            userid:$("#userid").val(),
            NickName:$("#NickName").val(),
            sortOrder: params.order,//排序
            sortName:params.sort,//排序字段
            orderID:$("#orderID").val()
        };
        return temp;
    };
    return oTableInit;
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

function changeNumDateFormat(value) {
    if(value == null || value ==""){
        value= 0;
    }
    var text = value + "";
    var re=/(?=(?!\b)(\d{3})+$)/g; //分割數字 1,000
    text = text.replace(re,",");
    return text;
}
