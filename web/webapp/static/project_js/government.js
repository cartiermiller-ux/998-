/*红色条为封号玩家,绿色为至尊玩家*/
$(function () {
    //1.初始化Table
    var oTable = new TableInit();
    oTable.Init();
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
            tip = "非法字符,請輸入-1000~1000的整數!";
            break;
        case 2:
            tip = "未輸入作弊率！";
            break;
        case 3:
            tip = "未輸入作弊分數！";
            break;
        case 4:
            tip = "非法字符,請輸入正整數!";
            break;
        case 5:
            tip = "封殺玩家賬號成功!";
            break;
        case 6:
            tip = "操作失敗!";
            break;
        case 7:
            tip = "封殺玩家賬號失敗!";
            break;
        case 8:
            tip = "解凍玩家賬號成功!";
            break;
        case 10:
            tip = "設置成功!";
            break;
        case 11:
            tip = "設置失敗!";
            break;
        case 12:
            tip = "請選擇房間!";
            break;
    }
    ZENG.msgbox.show(tip, i, 3000);
}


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



var TableInit = function () {
    var oTableInit = new Object();
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/UserAnalysis/Government/getTransactionList',         //請求后台的URL（*）
            method: 'get',                      //請求方式（*）
            toolbar: '#toolbar',                //工具按钮用哪个容器
            striped: true,                      //是否显示行间隔色
            cache: false,                       //是否使用缓存，默认为true，所以一般情况下需要設置一下这个属性（*）
            pagination: true,                   //是否显示分页（*）
            sortable: true,                     //是否启用排序
            sortName:"ApplyDate",             //排序列名
            sortOrder: "desc",                   //排序方式
            queryParams: oTableInit.queryParams,//传递参數（*）
            sidePagination: "client",           //分页方式：client客户端分页，server服务端分页（*）
            pageNumber:1,                       //初始化加载第一页，默认第一页
            pageSize: 15,                       //每页的记录行數（*）
            pageList: [15, 50, 100, 1000],        //可供選擇的每页的行數（*）
            search: true,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            // strictSearch: true,
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            height: 750,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "UserId",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [{
                field: 'number',
                title: '序號',
                width:5 ,
                align:'center',
                switchable:false,
                formatter:function(value,row,index){
                    //return index+1; //序号正序排序从1开始
                    var pageSize=$('#maintable').bootstrapTable('getOptions').pageSize;//通过表的#id 可以得到每页多少条
                    var pageNumber=$('#maintable').bootstrapTable('getOptions').pageNumber;//通过表的#id 可以得到当前第几页
                    return pageSize * (pageNumber - 1) + index + 1;    //返回每条的序号： 每页条數 * （当前页 - 1 ）+ 序号
                }
            },{
                field: 'UserID',
                title: '玩家ID',
                align: 'center',
                sortable : true,
            }, {
                field: 'Accounts',
                title: '玩家暱稱',
                align: 'center',
            }, {
                field: 'ShareID',
                title: '機器類型',
                align: 'center',
                formatter: function (value, row, index) {
                    if(value == 16){
                        return "安卓"
                    }else if(value == 64){
                        return "蘋果"
                    }else{
                        return "其他"
                    }
                },
            },{
                field: 'OnLineID',
                title: '訂單號',
                align: 'center',
                sortable : true,
            },{
                field: 'OrderID',
                title: '支付寶訂單號',
                align: 'center',
                sortable : true,
            },{
                field: 'OrderAmount',
                title: '訂單金額',
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
            },{
                field: 'PayAmount',
                title: '實付金額',
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
            },{
                field: 'Currency',
                title: '交易金幣',
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
            },{
                field: 'OrderStatus',
                title: '交易狀態',
                align: 'center',
                sortable : true,
                cellStyle :function (value, row, index) {
                    if(value == "已支付"){
                        return {
                            css:{"color":"#28a200","font-size":"18px"}
                        }
                    }else {
                        return {
                            css:{"color":"#bd0000","font-size":"18px"}
                        }
                    }
                },
            },{
                field: 'IPAddress',
                title: 'IP地址',
                align: 'center',
            },{
                field: 'ApplyDate',
                title: '交易日期',
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeDateFormat(value)
                }
            },]
        });
    };

    //得到查詢的参數
    oTableInit.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            PageSize: params.limit,   //页面大小
            PageIndex: params.offset,  //页码
            // sortOrder: params.order,//排序
            // sortName:params.sort,//排序字段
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




