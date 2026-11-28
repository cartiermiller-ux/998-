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
    url: ctx + "/Supreme/SupremeInfo/language",
    dataType: "json",
    success: function (data) {
        languageNow = data.language;
        exRate = data.exRate;
        decimal = data.decimal;
        if (languageNow == 0) {
            languageDate = 'zh-CN';
        } else if (languageNow == 1) {
            languageDate = 'en';
        }
        //1.初始化Table
        var oTable = new TableInit(data.language);
        oTable.Init();
        getTotalData();
        DatetimeBegin(languageDate);
        DatetimeEnd(languageDate);
    }
});
//查詢
$("#query").unbind().click(function () {
    var queryInfo = TableInit(languageNow);
    queryInfo.Init();
    getTotalData();
});

function toPage() {
    var pageNum = $("#pageNum").val();
    if (pageNum) {
        $('#maintable').bootstrapTable('selectPage', parseInt(pageNum));
    }
};


function getTotalData() {
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/Supreme/SupremeInfo/queryTotalData",
        data: {begindate: $("#begindate").val(),enddate:$("#enddate").val()},
        success: function (result) {
            $("#TotalDay").text((result.TotalDay!=null||result.TotalDay!="")?result.TotalDay:0);

            $("#TotalTax").text(changeNumDateFormat((result.TotalTax!=null||result.TotalTax!="")?result.TotalTax:0));
            $("#TotalSell").text(changeNumDateFormat((result.TotalSell!=null||result.TotalSell!="")?result.TotalSell:0));
            $("#TotalBuy").text(changeNumDateFormat((result.TotalBuy!=null||result.TotalBuy!="")?result.TotalBuy:0));
            $("#TotalEarn").text(changeNumDateFormat((result.TotalEarn!=null||result.TotalEarn!="")?result.TotalEarn:0));
            $("#TotalNoviceCard").text(changeNumDateFormat((result.TotalNoviceCard!=null||result.TotalNoviceCard!="")?result.TotalNoviceCard/100000:0));
        }
    });
}

//重置查詢框
$("#reset").unbind().click(function () {
    $("#begindate").val(""),
    $("#enddate").val("")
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

        return date.getFullYear() + "-" + month + "-" + currentDate ;
    }
}

var TableInit = function (language) {
    //0繁体中文,1英语
    var title=[];
    if (language == 0){
        $("#begindate").html("開始日期");
        $("#enddate").html("結束日期");
        $("#query").html("查詢");
        $("#reset").html("重置");

        $(".EN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis")
        })
        title= ["日期",
                "銀商轉出金額(A)",
                "銀商轉出次數",
                "銀商轉出總次數",
                "稅",
                "下分金額(B)",
                "下分次數",
                "總下分次數",
                "差異(A-B)",
                "消耗率"
        ]
    }else if(language == 1){
        $("#begindate").html("Start Date");
        $("#enddate").html("End Date");
        $("#query").html("Inquire");
        $("#reset").html("Reset");

        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })
        title= ["Date",
                "VIP transfer amount(A)",
                "VIP transfers",
                "VIP total transfers",
                "Tax",
                "Withdrawal(B)",
                "Withdrawal times",
                "Total withdrawals",
                "Difference(A-B)",
                "Consumption rate"]
    }
    var oTableInit = new Object(title);
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/Supreme/SupremeInfo/getSupreme',         //請求后台的URL（*）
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
                sortable : true,
                align: 'center'
            }, {
                field: 'sellScore',
                title: '銀商轉出金額(A)',
                sortable : true,
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle:{
                    css:{"color":"#8756d6"}
                }
            }, {
                field: 'sellCountnum',
                title: '銀商轉出次數',
                sortable : true,
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
                cellStyle:{
                    css:{"color":"#8756d6"}
                }
            },{
                field: 'TotalSellCountnum',
                title: '銀商轉出總次數',
                sortable : true,
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
                cellStyle:{
                    css:{"color":"#8756d6"}
                }
            },{
                field: 'Revenue',
                title: '稅',
                sortable : true,
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
            },{
                field: 'buyScore',
                title: '下分金額(B)',
                sortable : true,
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle:{
                    css:{"color":"#365e5c"}
                }
            }, {
                field: 'buyCountnum',
                title: '下分次數',
                sortable : true,
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
                cellStyle:{
                    css:{"color":"#365e5c"}
                }
            },{
                field: 'TotalBuyCountnum',
                title: '總下分次數',
                sortable : true,
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
                cellStyle:{
                    css:{"color":"#365e5c"}
                }
            },{
                field: 'Earn',
                title: '差異(A-B)',
                sortable : true,
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle :function (value, row, index) {
                    if(value >=0){
                        return {
                            css:{"color":"#957c4e","font-size":"18px"}
                        }
                    }else if(value < 0){
                        return {
                            css:{"color":"#7500b3","font-size":"18px"}
                        }
                    }
                },
            },{
                field: 'recover',
                title: '消耗率',
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDate(value)
                }
            }
            // ,{
            //     field: 'noviceCard',
            //     title: '新手卡',
            //     sortable : true,
            //     align: 'center',
            //     formatter: function (value, row, index) {
            //         return changeNumDateFormat((value!=null||value!="")?value/100000:0)
            //     }
            // }
            ]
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
    if(value == null || value == ""){
        value =0;
    }
    var text = value + "";
    var re=/(?=(?!\b)(\d{3})+$)/g; //分割數字 1,000
    text = text.replace(re,",");
    return text;
}


function changeNumDate(value) {
    if(value == null || value == ""){
        value = 0;
    }
    var text = (value * 100).toFixed(2) + "%";
    return text;
}

