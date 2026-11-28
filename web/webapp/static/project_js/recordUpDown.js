var languageNow = 0
var languageDate = 'zh-CN';
var exRate = 0;
var decimal = 0;
$.ajax({
    type: "post",
    url: ctx + "/Record/RecordUpDown/language",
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
        var oTable = new TableInit(data.language);
        oTable.Init();
        DatetimeBegin(languageDate);
        DatetimeEnd(languageDate);
        DatetimePicture(languageDate);
    }
});
//查詢
$("#query").unbind().click(function () {
    var queryInfo = TableInit(languageNow);
    queryInfo.Init();
});

//重置查詢框
$("#reset").unbind().click(function () {
    $("#begindate").val(""),
    $("#enddate").val("")
})

function toPage() {
    var pageNum = $("#pageNum").val();
    if (pageNum) {
        $('#maintable').bootstrapTable('selectPage', parseInt(pageNum));
    }
};


//重置查詢框
$("#resetPicture").unbind().click(function () {
    $("#pictureDate").val("");
});

$("#queryPicture").unbind().click(function () {
    totalOneData();
});


function DatetimePicture(languageDate) {
    $('#datetimepicker3').datetimepicker({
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
}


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
        var currentDate = date.getDate() < 10 ? "0" + (date.getDate()) : date.getDate();

        var hours = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
        var minutes = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
        var seconds = date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();

        return date.getFullYear() + "-" + month + "-" + currentDate ;
    }
}

function valueModify(value) {
    if(value == null || value == "")
        return;
    return value.toFixed(2) + "%";
}

function cellStyle(value) {
    if(value != null && value != ""){
        return {
            classes: 'text-nowrap another-class',
            css: {"background-color": "rgba(0, 128, 122, 0.28)"}
        }
    }else{
        return {
            classes: 'text-nowrap another-class',
            css: {"background-color": "white"}
        }
    }
}

Date.prototype.Format = function (fmt) { //author: meizz
    var o = {
        "M+": this.getMonth() + 1, //月份
        "d+": this.getDate(), //日
        "h+": this.getHours(), //小时
        "m+": this.getMinutes(), //分
        "s+": this.getSeconds(), //秒
        "q+": Math.floor((this.getMonth() + 3) / 3), //季度
        "S": this.getMilliseconds() //毫秒
    };
    if (/(y+)/.test(fmt)) fmt = fmt.replace(RegExp.$1, (this.getFullYear() + "").substr(4 - RegExp.$1.length));
    for (var k in o)
        if (new RegExp("(" + k + ")").test(fmt)) fmt = fmt.replace(RegExp.$1, (RegExp.$1.length == 1) ? (o[k]) : (("00" + o[k]).substr(("" + o[k]).length)));
    return fmt;
};

function toPercent(value){
    var str=Number(value*100).toFixed(2);
    str+="%";
    return str;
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
        $("#queryPicture").html("查詢");
        $("#resetPicture").html("重置");
        $("#query").html("查詢");
        $("#reset").html("重置");
        $("#begindate").attr("placeholder","開始日期");
        $("#enddate").attr("placeholder","結束日期");
        $("#pictureDate").attr("placeholder","選擇日期");


        title= ['日期','新增玩家上分','新增玩家上分次數','老玩家上分','老玩家上分次數','新玩家下分','新玩家下分次數','老玩家下分','老玩家下分次數','總上分次數/總上分人數','總下分次數/總下分人數',
            '總上下分次數/上分或下分人數','總上分','總下分','新增玩家差值','老玩家差值','總差值']
    }else if(language == 1){
        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        });

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        });

        $("#queryPicture").html("Inquire");
        $("#resetPicture").html("Reset");
        $("#query").html("Inquire");
        $("#reset").html("Reset");
        $("#begindate").attr("placeholder","Start Time");
        $("#enddate").attr("placeholder","Leave Time");
        $("#pictureDate").attr("placeholder","Choose Date");

        title= ['Date','Novice Buy Score','Novice Buy Times','Old User Buy Score','Old User Buy Times','Novice Sell Score','Novice Sell Times','Old User Sell Score','Old User Sell Times',
            'Total Buy Times/Total Buy User','Total Sell Times/Total Sell User','Total Times/ Total User','Total Deposit','Total Withdrawal','Add player difference','Old User Difference','Total Difference']
    }
    var oTableInit = new Object(title);
    var h = $(window).height()-280;
    if (h < 200){
        h = 200;
    }
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/Record/RecordUpDown/getRecordUpDown',         //請求后台的URL（*）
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
            height: h,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "everyTime",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [ {
                field: 'everyTime',
                title: title[0],
                align: 'center',
            formatter: function (value, row, index) {
            return changeDateFormat(value)
        }
            }, {
                field: 'newUserUp',
                title: title[1],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            }, {
                field: 'newUserUpTimes',
                title: title[2],
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            }, {
                field: 'oldUserUp',
                title: title[3],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            }, {
                field: 'oldUserUpTimes',
                title: title[4],
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            }, {
                field: 'newUserDown',
                title: title[5],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            }, {
                field: 'newUserDownTimes',
                title: title[6],
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            }, {
                field: 'oldUserDown',
                title: title[7],
                sortable: true,
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }

            }, {
                field: 'oldUserDownTimes',
                title: title[8],
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            }, {
                field: 'upRatio',
                title: title[9],
                align: 'center',
                formatter:function (value, row, index) {
                    return toPercent(value)
                },
            }, {
                field: 'downRatio',
                title: title[10],
                align: 'center',
                formatter:function (value, row, index) {
                    return toPercent(value)
                },
            }, {
                field: 'upDownNumRatio',
                title: title[11],
                align: 'center',
                formatter:function (value, row, index) {
                    return toPercent(value)
                },
            }, {
                field: 'totalUp',
                title: title[12],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }

            }, {
                field: 'totalDown',
                title: title[13],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            }, {
                field: 'newUserDifference',
                title: title[14],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            }, {
                field: 'oldUserDifference',
                title: title[15],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            }, {
                field: 'totalDifference',
                title: title[16],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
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

totalOneData();
function totalOneData() {
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/Record/RecordUpDown/getRecordUpDownDetail",
        data:{pictureDate:$("#pictureDate").val()},
        success: function (result) {
            var totalUp = [];
            var totalDown =  [];
            var totalDifference =  [];
            var everyTime =  [];
            for(var i=0; i<result.length;i++){
                totalUp.push(result[i].totalUp);
                totalDown.push(result[i].totalDown);
                totalDifference.push(result[i].totalDifference);
                var newTime = new Date(result[i].everyTime);
                everyTime.push(newTime.Format("yyyy-MM-dd hh:mm:ss").toString().substring(11,16));
            }
            DataLine(everyTime,totalUp,totalDown,totalDifference);
        }
    });
}

function DataLine(everyTime,totalUp,totalDown,totalDifference) {
    var textTrend = ''
    var textPool = []
    if(languageNow == 0){
        textTrend = "上下分走勢"
        textPool = ['總上分','總下分','總差異']
    }else if(languageNow == 1){
        textTrend = "Buy/Sell Score Trend"
        textPool = ['Total Deposit','Total Withdrawal','Total Difference']
    }
    var myChartTotal = echarts.init(document.getElementById('top1'));
    var optionTotal = {
        title: {
            text:textTrend,
            textStyle:{
                //文字颜色
                color:'#7658b9',
            }
        },
        tooltip : {
            trigger: 'axis',
            position:function(p){ //其中p为当前鼠标的位置
                return [p[0] + 10, p[1] - 10];
            },
            extraCssText:'width:200px;height:150px;background:#7658b9;'
        },
        legend: {
            data:textPool,
            textStyle: {
                color: '#7658b9'
            }
        },
        grid: {
            left: '2%',
            right: '10%',
            bottom: '3%',
            containLabel: true
        },
        xAxis:  {
            type: 'category',
            boundaryGap: false,
            data: everyTime,
            axisLine:{
                lineStyle:{
                    color:'#7658b9',
                }
            },
        },
        yAxis: {
            type: 'value',
            axisLine:{
                lineStyle:{
                    color:'#7658b9',
                }
            },
            splitLine:{
                show:true,
                lineStyle:{
                    color:'#7658b9',
                }
            }
        },
        series: [
            {
                name:textPool[0],
                type:'line',
                data:totalUp,
                itemStyle:{
                    normal:{
                        lineStyle:{
                            width:2,
                            type:'solid'  //'dotted'虚线 'solid'实线
                        },
                    }
                },

                smooth: true
            },
            {
                name:textPool[1],
                type:'line',
                data:totalDown,
                itemStyle:{
                    normal:{
                        lineStyle:{
                            width:2,
                            type:'solid'  //'dotted'虚线 'solid'实线
                        },
                    }
                },

                smooth: true
            },
            {
                name:textPool[2],
                type:'line',
                data:totalDifference,
                itemStyle:{
                    normal:{
                        lineStyle:{
                            width:2,
                            type:'solid'  //'dotted'虚线 'solid'实线
                        },
                    }
                },

                smooth: true
            }
        ]
    };
    myChartTotal.setOption(optionTotal);
};


