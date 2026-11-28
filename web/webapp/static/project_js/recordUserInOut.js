var languageNow = 0
var languageDate = 'zh-CN';
var exRate = 0;
var decimal = 0;
//1.初始化Table
$.ajax({
    type: "post",
    url: ctx + "/usergold/userScoreInfo/language",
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
        getTotalData();
    }
});

//查詢
$("#query").unbind().click(function () {
    // getTotalData();
    $.ajax({
        type: "post",
        url: ctx + "/usergold/userScoreInfo/language",
        dataType: "json",
        success: function (data) {
            var queryInfo = TableInit(data.language);
            queryInfo.Init();
        }
    });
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
        url: ctx + "/inoutroom/recorduserinout/querySelectData",
        success: function (result) {
            var htmlSelect = "";
            if (languageNow == 0){
                htmlSelect = "<option value='0'>請選擇</option>";
                for(var i=0;i<result.length;i++){
                    htmlSelect += '<option value="'+result[i].id+'">'+result[i].ServerNameC+'</option>';
                }
            } else if(languageNow == 1){
                htmlSelect = "<option value='0'>Choose</option>";
                for(var i=0;i<result.length;i++){
                    htmlSelect += '<option value="'+result[i].id+'">'+result[i].ServerNameEN+'</option>';
                }
            }
            $("#gamePerformances").empty().append(htmlSelect);
        }
    });
}
//重置查詢框
$("#reset").unbind().click(function () {
    $("#begindate").val("");
    $("#enddate").val("");
    $("#gamePerformances").val("0");
    $("#userId").val("");
})

DatetimeBegin();
function DatetimeBegin() {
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
DatetimeEnd();
function DatetimeEnd() {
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
        $("#userId").attr("placeholder","玩家ID");
        $("#begindate").attr("placeholder","開始日期");
        $("#enddate").attr("placeholder","結束日期");


        title= ['序號','玩家ID','玩家暱稱','遊戲名稱','进入時間','进入金幣','离开時間','金幣變動','赢盤數','輸盤數','遊戲時間(秒)']
    }else if(language == 1){
        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        });

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        });
        $("#query").html("Inquire");
        $("#reset").html("Reset");
        $("#userId").attr("placeholder","User Account");
        $("#begindate").attr("placeholder","Start Time");
        $("#enddate").attr("placeholder","Leave Time");

        title= ['Number','User Account','Nick Name','Game Name','Enter Time','Carrying Score','Leave Time','Score Change','Wins Counts','Lose Counts','Game Time(Sec)']
    }
    var oTableInit = new Object(title);
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/inoutroom/recorduserinout/getRecordInOutInfo',         //請求后台的URL（*）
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
            showColumns: true,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            height: 650,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "userid",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            showExport: true,                     //是否显示導出
            exportDataType: "basic",              //basic', 'all', 'selected'.
            columns: [  {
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
                align: 'center'
            },{
                field: 'NickName',
                title: title[2],
                align: 'center'
            },{
                field: 'ServerID',
                title: title[3],
                align: 'center'
            },{
                field: 'EnterTime',
                title: title[4],
                sortable : true,
                align: 'center',
                cellStyle :function (value, row, index) {
                    return {
                        css:{"color":"#8756d6"}
                    }
                },
                formatter: function (value, row, index) {
                    return changeDateFormat(value)
                }
            }, {
                field: 'EnterScore',
                title: title[5],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            }, {
                field: 'LeaveTime',
                title: title[6],
                sortable : true,
                align: 'center',
                formatter: function (value, row, index) {
                    return changeDateFormat(value)
                }
            }, {
                field: 'Score',
                title: title[7],
                sortable : true,
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle :function (value, row, index) {
                    if(value >=0){
                        return {
                            css:{"color":"#8756d6"}
                        }
                    }else if(value < 0){
                        return {
                            css:{"color":"#365e5c"}
                        }
                    }
                },
            }, {
                field: 'WinCount',
                title: title[8],
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            }, {
                field: 'LostCount',
                title: title[9],
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            }, {
                field: 'PlayTimeCount',
                title: title[10],
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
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
            userId:$("#userId").val(),
            gamePerformances:$("#gamePerformances option:selected").val(),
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

