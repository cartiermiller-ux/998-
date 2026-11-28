var languageNow = 0;
var exRate = 0;
var decimal = 0;
$.ajax({
    type: "post",
    url: ctx + "/everyDayLog/everyDayLogInfo/language",
    dataType: "json",
    success: function (data) {
        languageNow = data.language;
        exRate = data.exRate;
        decimal = data.decimal;
        var oTable = new TableInit(data.language);
        oTable.Init();
    }
});


function toPage() {
    var pageNum = $("#pageNum").val();
    if (pageNum) {
        $('#maintable').bootstrapTable('selectPage', parseInt(pageNum));
    }
};


var prompt = [];
if (languageNow == 0){
    prompt = ['操作成功!','操作失敗!']
} else {
    prompt = ['Operation success!','Operation failure!']
}

//提示消息
function clickautohide(i){
    var tip = "";
    switch(i){
        case 1:
            tip = prompt[0];
            break;
        case 2:
            tip = prompt[1];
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

//管理按钮
function AddFunctionAltyButton(value,row,index) {
    return[
        '<button id="manager" class="btn btn-primary" data-am-modal="{target: \'#myModal\', closeViaDimmer: 0}" type="button" >解卡</button>'
    ].join("")
}

//状态判断
window.operateEvents = {
    "click #manager":function(e,value,row,index){
        $("#useridShow").val("");

        $("#useridShow").val(row.UserId);
        $.ajax({
            type: "post",
            url: ctx+ "/usergold/userScoreInfo/cancelBlackCard",
            data: {userid:$("#useridShow").val()},
            dataType: "json",
            success: function(data){
                clickautohide(1);
                var queryIn = TableInit();
                queryIn.Init();
            },
            error:function () {
                clickautohide(2);
            }
        });
    },
}

var TableInit = function (language) {
    var title=[];
    if (language == 0){
        $(".EN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis")
        })

        title= ['序號','玩家ID','玩家暱稱','總金幣','今日輸贏','總輸贏','上分','下分','作弊率','剩餘作弊分數','新手作弊率','剩餘新手作弊分數',
            '註冊時間','操作']
    }else if(language == 1){
        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        });

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        });

        title= ['Number','User ID','Nick Name', 'Total Coin','Today Win/Loss','Total Win/Loss','Deposit','Withdrawal','Cheating Rate','Remaining Cheating Score','Novice Cheating Rate','Remaining Novice Cheating Score',
          'Register Date','Operating']
    }
    var oTableInit = new Object(title);
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/blackcard/BlackCard/queryBlackCard',         //請求后台的URL（*）
            method: 'get',                      //請求方式（*）
            toolbar: '#toolbar',                //工具按钮用哪个容器
            striped: true,                      //是否显示行间隔色
            cache: false,                       //是否使用缓存，默认为true，所以一般情况下需要設置一下这个属性（*）
            pagination: true,                   //是否显示分页（*）
            sortable: true,                     //是否启用排序
            sortOrder: "asc",                   //排序方式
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
                title: title[0],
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
                field: 'UserId',
                title: title[1],
                align: 'center',
                sortable : true
            }, {
                field: 'NickName',
                title: title[2],
                align: 'center',
                sortable : true,
            }, {
                field: 'Score',
                title: title[3],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            }, {
                field: 'TodayWinLose',
                title: title[4],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            },{
                field: 'NetGameScore',
                title: title[5],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            }, {
                field: 'BuyScore',
                title: title[6],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle:function (value, row, index) {
                    if(value ==0){
                        return {
                            css:{"color":"#bd0000"}
                        }
                    }else if(value > 0){
                        return {
                            css:{"color":"#7500b3"}
                        }
                    }
                }
            },{
                field: 'SellScore',
                title: title[7],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle:{
                    css:{"color":"#28a200"}
                }
            },{
                field: 'cProbability',
                title:title[8],
                align: 'center',
                sortable : true
            }, {
                field: 'cScore',
                title: title[9],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            }, {
                field: 'NewPro',
                title: title[10],
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return DateFormatNow(value)
                },
            },{
                field: 'NewScore',
                title: title[11],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
            },{
                field: 'RegisterDate',
                title: title[12],
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeDateFormat(value)
                }
            },{
                field: 'button',
                title:title[13],
                align: 'center',
                events:operateEvents,
                formatter:AddFunctionAltyButton
            }]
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




