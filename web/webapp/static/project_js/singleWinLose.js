var languageNow = 0
var languageDate = 'zh-CN';
$.ajax({
    type: "post",
    url: ctx + "/everyDayLog/everyDayLogInfo/language",
    dataType: "json",
    success: function (data) {
        languageNow = data.language;
        if (languageNow == 0) {
            languageDate = 'zh-CN';
        } else if (languageNow == 1) {
            languageDate = 'en';
        }
        DatetimePicture(languageDate);
        totalOneData();
    }
})

//重置查詢框
$("#resetPicture").unbind().click(function () {
    $("#pictureDate").val("");
});

$("#queryPicture").unbind().click(function () {
    totalOneData();
});


function DatetimePicture(languageDate) {
    $('#datetimepicker3').datetimepicker({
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
}

// DatetimeBegin();
// function DatetimeBegin() {
//     $('#datetimepicker1').datetimepicker({
//         language: 'zh-CN',//显示中文
//         format: 'yyyy-mm-dd',//显示格式
//         minView: "month",//設置只显示到月份
//         // initialDate: new Date(),
//         autoclose: true,//选中自动关闭
//         todayBtn: true,//显示今日按钮
//         locale: moment.locale('zh-cn')
//     });
//     //默认获取当前日期
//     var today = new Date();
//     var nowdate = (today.getFullYear()) + "-" + (today.getMonth() + 1) + "-" + today.getDate();
//     //对日期格式进行处理
//     var date = new Date(nowdate);
//     var mon = date.getMonth() + 1;
//     var day = date.getDate();
//     var mydate = date.getFullYear() + "-" + (mon < 10 ? "0" + mon : mon) + "-" + (day < 10 ? "0" + day : day);
//     // document.getElementById("begindate").value = mydate;
// }
// DatetimeEnd();
// function DatetimeEnd() {
//     $('#datetimepicker2').datetimepicker({
//         language: 'zh-CN',//显示中文
//         format: 'yyyy-mm-dd',//显示格式
//         minView: "month",//設置只显示到月份
//         // initialDate: new Date(),
//         autoclose: true,//选中自动关闭
//         todayBtn: true,//显示今日按钮
//         locale: moment.locale('zh-cn')
//     });
//     //默认获取当前日期
//     var today = new Date();
//     var nowdate = (today.getFullYear()) + "-" + (today.getMonth() + 1) + "-" + today.getDate();
//     //对日期格式进行处理
//     var date = new Date(nowdate);
//     var mon = date.getMonth() + 1;
//     var day = date.getDate();
//     var mydate = date.getFullYear() + "-" + (mon < 10 ? "0" + mon : mon) + "-" + (day < 10 ? "0" + day : day);
//     // document.getElementById("enddate").value = mydate;
// }

//转换日期格式(時間戳转换为datetime格式)
// function changeDateFormat(cellval) {
//     var dateVal = cellval + "";
//     if (cellval != null) {
//         var date = new Date(parseInt(dateVal.replace("/Date(", "").replace(")/", ""), 10));
//         var month = date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1;
//         var currentDate = date.getDate() < 10 ? "0" + (date.getDate()) : date.getDate();
//
//         var hours = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
//         var minutes = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
//         var seconds = date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
//
//         return date.getFullYear() + "-" + month + "-" + currentDate ;
//     }
// }

// function valueModify(value) {
//     if(value == null || value == "")
//         return;
//     return value.toFixed(2) + "%";
// }
//
// function cellStyle(value) {
//     if(value != null && value != ""){
//         return {
//             classes: 'text-nowrap another-class',
//             css: {"background-color": "rgba(0, 128, 122, 0.28)"}
//         }
//     }else{
//         return {
//             classes: 'text-nowrap another-class',
//             css: {"background-color": "white"}
//         }
//     }
// }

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

// var TableInit = function () {
//     var oTableInit = new Object();
//     //初始化Table
//     oTableInit.Init = function () {
//         $('#maintable').bootstrapTable('destroy');
//         $('#maintable').bootstrapTable({
//             url:ctx+ '/Record/RecordUpDown/getRecordUpDown',         //請求后台的URL（*）
//             method: 'get',                      //請求方式（*）
//             toolbar: '#toolbar',                //工具按钮用哪个容器
//             striped: true,                      //是否显示行间隔色
//             cache: false,                       //是否使用缓存，默认为true，所以一般情况下需要設置一下这个属性（*）
//             pagination: true,                   //是否显示分页（*）
//             sortable: true,                     //是否启用排序
//             sortOrder: "asc",                   //排序方式
//             queryParams: oTableInit.queryParams,//传递参數（*）
//             sidePagination: "server",           //分页方式：client客户端分页，server服务端分页（*）
//             pageNumber:1,                       //初始化加载第一页，默认第一页
//             pageSize: 15,                       //每页的记录行數（*）
//             pageList: [15, 50, 100],        //可供選擇的每页的行數（*）
//             search: false,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
//             strictSearch: true,
//             showColumns: false,                  //是否显示所有的列
//             showRefresh: false,                  //是否显示刷新按钮
//             minimumCountColumns: 2,             //最少允许的列數
//             clickToSelect: true,                //是否启用点击选中行
//             height: 670,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
//             uniqueId: "everyTime",                     //每一行的唯一标识，一般为主键列
//             showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
//             cardView: false,                    //是否显示详细视图
//             detailView: false,                   //是否显示父子表
//             columns: [ {
//                 field: 'everyTime',
//                 title: '日期',
//                 align: 'center',
//             formatter: function (value, row, index) {
//             return changeDateFormat(value)
//         }
//             }, {
//                 field: 'newUserUp',
//                 title: '新增玩家上分',
//                 sortable : true,
//                 align: 'center',
//                 formatter: function (value, row, index) {
//                     return changeNumDateFormat(value)
//                 }
//             }, {
//                 field: 'newUserUpTimes',
//                 title: '新增玩家上分次數',
//                 sortable : true,
//                 align: 'center',
//                 formatter: function (value, row, index) {
//                     return changeNumDateFormat(value)
//                 }
//             }, {
//                 field: 'oldUserUp',
//                 title: '老玩家上分',
//                 sortable : true,
//                 align: 'center',
//                 formatter: function (value, row, index) {
//                     return changeNumDateFormat(value)
//                 }
//             }, {
//                 field: 'oldUserUpTimes',
//                 title: '老玩家上分次數',
//                 sortable : true,
//                 align: 'center',
//                 formatter: function (value, row, index) {
//                     return changeNumDateFormat(value)
//                 }
//             }, {
//                 field: 'newUserDown',
//                 title: '新玩家下分',
//                 sortable : true,
//                 align: 'center',
//                 formatter: function (value, row, index) {
//                     return changeNumDateFormat(value)
//                 }
//             }, {
//                 field: 'newUserDownTimes',
//                 title: '新玩家下分次數',
//                 sortable : true,
//                 align: 'center',
//                 formatter: function (value, row, index) {
//                     return changeNumDateFormat(value)
//                 }
//             }, {
//                 field: 'oldUserDown',
//                 title: '老玩家下分',
//                 sortable: true,
//                 align: 'center',
//                 formatter: function (value, row, index) {
//                     return changeNumDateFormat(value)
//                 }
//
//             }, {
//                 field: 'oldUserDownTimes',
//                 title: '老玩家下分次數',
//                 sortable : true,
//                 align: 'center',
//                 formatter: function (value, row, index) {
//                     return changeNumDateFormat(value)
//                 }
//             }, {
//                 field: 'totalUp',
//                 title: '總上分',
//                 sortable : true,
//                 align: 'center',
//                 formatter: function (value, row, index) {
//                     return changeNumDateFormat(value)
//                 }
//
//             }, {
//                 field: 'totalDown',
//                 title: '總下分',
//                 sortable : true,
//                 align: 'center',
//                 formatter: function (value, row, index) {
//                     return changeNumDateFormat(value)
//                 }
//             }, {
//                 field: 'newUserDifference',
//                 title: '新增玩家差值',
//                 sortable : true,
//                 align: 'center',
//                 formatter: function (value, row, index) {
//                     return changeNumDateFormat(value)
//                 }
//             }, {
//                 field: 'oldUserDifference',
//                 title: '老玩家差值',
//                 sortable : true,
//                 align: 'center',
//                 formatter: function (value, row, index) {
//                     return changeNumDateFormat(value)
//                 }
//             }, {
//                 field: 'totalDifference',
//                 title: '總差值',
//                 sortable : true,
//                 align: 'center',
//                 formatter: function (value, row, index) {
//                     return changeNumDateFormat(value)
//                 }
//             }]
//         });
//     };
//
//     //得到查詢的参數
//     oTableInit.queryParams = function (params) {
//         var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
//             PageSize: params.limit,   //页面大小
//             PageIndex: params.offset,  //页码
//             begindate:$("#begindate").val(),
//             enddate:$("#enddate").val(),
//             sortOrder: params.order,//排序
//             sortName:params.sort//排序字段
//     };
//         return temp;
//     };
//     return oTableInit;
// };
//
// function changeNumDateFormat(value) {
//     if(value == null || value ==""){
//         value= 0;
//     }
//     var text = value + "";
//     var re=/(?=(?!\b)(\d{3})+$)/g; //分割數字 1,000
//     text = text.replace(re,",");
//     return text;
// }


function totalOneData() {
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/Record/RecordUpDown/queryRecordSingleWinLose",
        data:{pictureDate:$("#pictureDate").val()},
        success: function (result) {
            var  top1=result.top1;
            var  top2=result.top2;
            var  top3=result.top3;
            var  top4=result.top4;
            var  top5=result.top5;
            var  top6=result.top6;
            var  down1=result.down1;
            var  down2=result.down2;
            var  down3=result.down3;
            var  down4=result.down4;
            var  down5=result.down5;
            var  down6=result.down6;

            DataLine(top1,top2,top3,top4,top5,top6,down1,down2,down3,down4,down5,down6);
        }
    });
}

function DataLine(top1,top2,top3,top4,top5,top6,down1,down2,down3,down4,down5,down6) {
    var text = '';
    var textList = [];
    if(languageNow == 0){
        text = '單次輸贏統計';
        textList = ['赢0~100萬','赢100萬~1000萬','赢1000萬~5000萬','赢5000萬~1億','赢1億~2億','赢2億以上','输0~100萬','输100萬~1000萬','输1000萬~5000萬','输5000萬~1億','输1億~2億','输2億以上'];
    }else if(languageNow == 1){
        text = 'Single win or lose statistics';
        textList = ['Win(0～100)','Win(100～1 Thousand)','Win(1 Thousand～5 Thousand)','Win(5 Thousand～10 Thousand)','Win(10 Thousand～20 Thousand)','Win(>20 Thousand)',
            'Loss(0～100)','Loss(100～1 Thousand)','Loss(1 Thousand～5 Thousand)','Loss(5 Thousand～10 Thousand)','Loss(10 Thousand～20 Thousand)','Loss(>20 Thousand)'];
    }
    var myChartTotal = echarts.init(document.getElementById('top1'));
    var option = {
        title: {
            text: text,
            textStyle:{
                //文字颜色
                color:'#7658b9',
            }
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            },
            extraCssText:'width:200px;height:150px;#7658b9;'
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'value',
            boundaryGap: [0],
            axisLine:{
                lineStyle:{
                    color:'#7658b9',
                }
            },
        },
        yAxis: {
            type: 'category',
            data: textList,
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
                name: text,
                type: 'bar',
                data: [top1, top2, top3, top4, top5,top6, down1,down2,down3,down4,down5,down6],
                itemStyle: {
                    //通常情况下：
                    normal:{
                        //每个柱子的颜色即为colorList數组里的每一项，如果柱子數目多于colorList的长度，则柱子颜色循环使用该數组
                        color: function (params){
                            var colorList = ['rgb(164,205,238)','rgb(42,170,227)','rgb(25,46,94)','rgb(195,129,235)','rgb(195,210,235)','rgb(295,229,235)','rgb(164,205,238)','rgb(42,170,227)','rgb(25,46,94)','rgb(195,129,235)','rgb(195,210,235)','rgb(295,229,235)'];
                            return colorList[params.dataIndex];
                        }
                    },
                    //鼠标悬停时：
                    emphasis: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: 'rgba(0, 0, 0, 0.5)'
                    }
                },
            }
        ]
    };

    myChartTotal.setOption(option);
};


