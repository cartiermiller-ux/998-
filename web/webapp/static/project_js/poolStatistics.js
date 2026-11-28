var languageNow = 0
var languageDate = 'zh-CN';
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
        if (languageNow == 0){
            languageDate = 'zh-CN';
        }else if(languageNow == 1){
            languageDate = 'en';
        }
        var oTable = new TableInit(data.language);
        oTable.Init();
        DatetimeBegin(languageDate);
        DatetimeEnd(languageDate);
        DatetimePicture(languageDate);
        getTotalData();
    }
});


//查詢
$("#query").unbind().click(function () {
    var queryInfo = TableInit(languageNow);
    queryInfo.Init();
    getTotalData();
});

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

function getTotalData() {
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/backstage/lake/stockInfoNow",
        data: {begindate: $("#begindate").val(),enddate:$("#enddate").val()},
        success: function (result) {
            $("#poolDate").html(changeNumDateFormat(result.poolTotal1==null?0:result.poolTotal1));
            $("#ab").html(changeNumDateFormat(result.ab==null?0:result.ab));
            $("#abcd").html(changeNumDateFormat(result.abcd==null?0:result.abcd));
            $("#abef").html(changeNumDateFormat(result.abef==null?0:result.abef));
        }
    });
}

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
});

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

        return date.getFullYear() + "-" + month + "-" + currentDate;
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
        $("#queryPicture").html("查詢");
        $("#resetPicture").html("重置");
        $("#queryBank").html("查詢");
        $("#resetBank").html("重置");
        $("#begindate").attr("placeholder","開始日期");
        $("#enddate").attr("placeholder","結束日期");
        $("#pictureDate").attr("placeholder","選擇日期");


        title= ['日期','系統庫存1','系統庫存2','系統庫存3','玩家金幣(A)','代理金幣B(非總代)','總代幣商金幣(C)']
    }else if(language == 1){
        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        });

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        });

        $("#queryPicture").html("Inquire");
        $("#resetPicture").html("Reset");
        $("#queryBank").html("Inquire");
        $("#resetBank").html("Reset");
        $("#begindate").attr("placeholder","Start Time");
        $("#enddate").attr("placeholder","Leave Time");
        $("#pictureDate").attr("placeholder","Choose Date");

        title= ['Date','System Pool1','System Pool2','System Pool3','User Score(A)','Agent Score B(without General Agent)','General agent Score']
    }
    var oTableInit = new Object(title);
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/backstage/lake/stockInfo',         //請求后台的URL（*）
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
            uniqueId: "everyDay",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [  {
                field: 'everyTime',
                title: title[0],
                sortable : true,
                align: 'center',
                formatter: function (value, row, index) {
                    return changeDateFormat(value)
                }
            },  {
                field: 'poolNum1',
                title: title[1],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            },  {
                field: 'poolNum2',
                title: title[2],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            },  {
                field: 'poolNum3',
                title: title[3],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            },  {
                field: 'userNumTake',
                title: title[4],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            },  {
                field: 'supermeNumTake',
                title: title[5],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            },  {
                field: 'supermeZDNumTake',
                title: title[6],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            },  {
                field: 'abcd',
                title: 'A+B',
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            },  {
                field: 'abef',
                title: 'A+C',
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
        url: ctx + "/backstage/lake/stockInfoOne",
        data:{pictureDate:$("#pictureDate").val()},
        success: function (result) {
            var abcd = [];
            var abef =  [];
            var poolNum1 =  [];
            var poolNum2 =  [];
            var poolNum3 =  [];
            var everyTime =  [];
            var ab = [];
            for(var i=0; i<result.length;i++){
                abcd.push((Number(result[i].abcd)/exRate).toFixed(decimal));
                abef.push((Number(result[i].abef)/exRate).toFixed(decimal));
                poolNum1.push((Number(result[i].poolNum1)/exRate).toFixed(decimal));
                poolNum2.push((Number(result[i].poolNum2)/exRate).toFixed(decimal));
                poolNum3.push((Number(result[i].poolNum3)/exRate).toFixed(decimal));
                ab.push((Number(result[i].ab)/exRate).toFixed(decimal));
                var newTime = new Date(result[i].everyTime);
                everyTime.push(newTime.Format("yyyy-MM-dd hh:mm:ss").toString().substring(11,16));
            }
            DataLine(everyTime,abcd,abef,poolNum1,poolNum2,poolNum3,ab);
        }
    });
}


function DataLine(everyTime,abcd,abef,poolNum1,poolNum2,poolNum3,ab) {
    var textTrend = ''
    var textPool = ''
    if(languageNow == 0){
        textTrend = "庫存走勢"
        textPool = '系統庫存'
    }else if(languageNow == 1){
        textTrend = "Stock Trend"
        textPool = 'System Pool'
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
            data:[textPool,'A+B','A+C','A'],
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
                name:textPool,
                type:'line',
                data:poolNum1,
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
                name:textPool,
                type:'line',
                data:poolNum2,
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
                name:textPool,
                type:'line',
                data:poolNum3,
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
                name:'A+B',
                type:'line',
                data:abcd,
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
                name:'A+C',
                type:'line',
                data:abef,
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
                name:'A',
                type:'line',
                data:ab,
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
}

