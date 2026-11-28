var languageNow = 0
var languageDate = 'zh-CN';
var exRate = 0;
var decimal = 0;
$.ajax({
    type: "post",
    url: ctx + "/bankrecord/insureRecord/language",
    dataType: "json",
    success: function (data) {
        languageNow = data.language
        exRate = data.exRate;
        decimal = data.decimal;
        if (languageNow == 0){
            languageDate = 'zh-CN';
        }else if(languageNow == 1){
            languageDate = 'en';
        }
        var oTable = new TableInit(data.language);
        oTable.Init();
        DatetimeBegin(languageDate);
        DatetimeEnd(languageDate);

    }
});
//查詢
$("#query").unbind().click(function () {
    var queryInfo = TableInit(languageNow);
    queryInfo.Init();
});

//重置查詢框
$("#reset").unbind().click(function () {
    $("#begindate").val("");
    $("#enddate").val("");
    $("#sourceUserId").val("");
    $("#targetUserId").val("");
    $("#insureType").val("0");
    $("#idT").val("");
});

function toPage() {
    var pageNum = $("#pageNum").val();
    if (pageNum) {
        $('#maintable').bootstrapTable('selectPage', parseInt(pageNum));
    }
};


function DatetimeBegin(languageDate) {
    console.log(languageDate);
    $('#datetimepicker1').datetimepicker({
        language:languageDate,//显示中文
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

        return date.getFullYear() + "-" + month + "-" + currentDate + " "+ hours+":"+minutes+ ":"+ seconds;
    }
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
        $("#query").html("查詢");
        $("#reset").html("重置");
        $("#begindate").attr("placeholder","開始日期");
        $("#enddate").attr("placeholder","結束日期");
        $("#sourceUserId").attr("placeholder","轉賬人賬號");
        $("#targetUserId").attr("placeholder","被轉人賬號");


        title= ['轉賬人賬號','轉賬人攜帶金幣','被轉人賬號','被轉人攜帶金幣','變動金額','操作日期','轉賬類型','備註']
    }else if(language == 1){
        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        });

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        });
        $("#query").html("Inquire");
        $("#reset").html("Reset");
        $("#begindate").attr("placeholder","Start Time");
        $("#enddate").attr("placeholder","Leave Time");
        $("#sourceUserId").attr("placeholder","Transferor Account");
        $("#targetUserId").attr("placeholder","Transferee Account");

        title= ['Transferor Account','Transferor Carrying Score','Transferee Account','Transferee Carrying Score','Changes Score','Date','Type','Note']
    }
    var oTableInit = new Object(title);
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/bankrecord/insureRecord/queryInsureRecoud',         //請求后台的URL（*）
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
            pageSize: 15,                       //每页的记录行數（*）
            pageList: [15, 50, 100, 1000],        //可供選擇的每页的行數（*）
            search: false,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            strictSearch: true,
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            height: 650,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "userid",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [{
                field: 'sourceUserId',
                title: '转账人ID',
                align: "center",
                cellStyle:{
                    css:{"color":"#8756d6"}
                }
            },{
                field: 'sourceUserAccount',
                title: title[0],
                align: "center",
                cellStyle:{
                    css:{"color":"#8756d6"}
                }
            }, {
                field: 'sourceGold',
                title: title[1],
                align: "center",
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            },  {
                field: 'targetUserAccount',
                title: title[2],
                align: "center",
                cellStyle:{
                    css:{"color":"#bd0000"}
                }
            }, {
                field: 'targetUserId',
                title: '被转人ID',
                align: "center",
                cellStyle:{
                    css:{"color":"#bd0000"}
                }
            }, {
                field: 'targetGold',
                title: title[3],
                align: "center",
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            },{
                field: 'transferCoin',
                title: title[4],
                sortable : true,
                align: "center",
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle :function (value, row, index) {
                    if(value >=0){
                        return {
                            css:{"color":"#28a200","font-size":"18px"}
                        }
                    }else if(value < 0){
                        return {
                            css:{"color":"#7500b3","font-size":"18px"}
                        }
                    }
                },
            },{
                field: 'writeTime',
                title: title[5],
                sortable : true,
                align: "center",
                formatter: function (value, row, index) {
                    return changeDateFormat(value)
                }
            },{
                field: 'type',
                title:title[6],
                align: "center",
                cellStyle:{
                    css:{"color":"#8756d6"}
                }
            },{
                field: 'remark',
                title: title[7],
                align: "center"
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
            sourceUserId:$("#sourceUserId").val(),
            targetUserId:$("#targetUserId").val(),
            insureType:$("#insureType option:selected").val(),
            sortOrder: params.order,//排序
            sortName:params.sort,//排序字段
            idT:$("#idT").val()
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

