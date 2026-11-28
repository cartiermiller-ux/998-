var languageNow = 0;
var serverList = [];
var languageDate = '';
var title = [];
var hallTitle = [];
var areaTitle = '';
$(function () {
    $.ajax({
        type: "post",
        url: ctx+ "/onlineuser/OnlineServerNumber/language",
        dataType: "json",
        success: function(data){
            languageNow = data.language;
            serverList = data.serverList;
            if (languageNow == 0){
                languageDate = 'zh-CN';
                title = ["房間1","房間2","房間3"];
                hallTitle = ['遊戲','大廳','總玩家','至尊玩家','在線人數:','玩家走勢(半小時記錄一次)'];
                areaTitle = '遊戲在線人數';
                $("#begindate").attr("placeholder","日期選擇");
                $("#query").html("查詢");
                $("#reset").html("重置");

                $(".EN").each(function () {
                    $(this).removeClass("language-dis").addClass("language-dis")
                })

                $(".CN").each(function () {
                    $(this).removeClass("language-dis")
                })
            }else if(languageNow == 1){
                languageDate = 'en';
                title = ["LV1","LV2","LV3"];
                hallTitle = ['playing','hall','players','agent','online player:','Recent Player Count(a half an hour)'];
                areaTitle = 'Number of games online';
                $("#begindate").attr("placeholder","DateTime");
                $("#query").html("Inquire");
                $("#reset").html("Reset");

                $(".EN").each(function () {
                    $(this).removeClass("language-dis")
                })

                $(".CN").each(function () {
                    $(this).removeClass("language-dis").addClass("language-dis")
                })
            }

            getfilerun();
            DatetimeBegin(languageDate);
            totalData();
        }
    });

})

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

//重置查詢框
$("#reset").unbind().click(function () {
    $("#begindate").val("");
});

$("#query").unbind().click(function () {
    totalData();
});


function DatetimeBegin(languageDate) {
    $('#datetimepicker1').datetimepicker({
        language: languageDate,//显示中文
        format: 'yyyy-mm-dd',//显示格式
        minView: "month",//設置只显示到月份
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
var superUser = [0];
var userInGameNum= [0];
var userInHall= [0];

var DataInfo = [];

function getfilerun() {
    $.ajax({
        type : "POST",  //提交方式
        url : ctx+"/onlineuser/OnlineServerNumber/getNumberFile",//路径
        data : {},//數据，这里使用的是Json格式进行传输
        cache:false,
        success : function(result) {//返回數据根據结果进行相应的处理
            superUser[0] = result.superUser;
            userInGameNum[0] = result.userInGameNum;
            userInHall[0] = result.userInHall;
            var gamenumtype = result.userInRoom;
            var ServerInfo = result.ServerInfo;
            var gameSize = gamenumtype.length;
            var serverSize = ServerInfo.length;
            for (var i=0;i<serverSize;i++){
                for (var j=0;j<gameSize;j++){
                    if (ServerInfo[i].ServerID == gamenumtype[j].wServerID){
                        var jsonData = {};
                        jsonData.ServerID = gamenumtype[j].wServerID;
                        jsonData.GameID = ServerInfo[i].GameID;
                        jsonData.SortID = ServerInfo[i].SortID;
                        // jsonData.num = gamenumtype[j].num

                        //多房间时使用
                        var key = "num"+ServerInfo[i].SortID;
                        jsonData[key] = gamenumtype[j].num;
                        DataInfo.push(jsonData);
                    }
                }
            }
            console.log(DataInfo);
            picture();
        }
    });
}
// function funcDemo(){
// //每隔10秒执行一次getfilerun方法
//     window.setInterval("getfilerun()",10000);
//     window.setInterval("totalData()",10000);
// }
// window.onload = funcDemo;

var myChart = echarts.init(document.getElementById('heading'));
var myChart1 = echarts.init(document.getElementById('buttom1'));

function totalData() {
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/onlineuser/OnlineServerNumber/getMaxNumberFile",
        data:{begindate:$("#begindate").val()},
        cache:false,
        success: function (result) {
            $("#totalMax").val(null == result.totalPlayerMax?0:result.totalPlayerMax);
            $("#totalMin").val(null == result.totalPlayerMin?0:result.totalPlayerMin);
            $("#average").val(null == result.averge?0:result.averge.toFixed(2));
        }
    });

    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/onlineuser/OnlineServerNumber/queryAllData",
        data:{begindate:$("#begindate").val()},
        cache:false,
        success: function (result) {
            var hall = [];
            var gameRoom = [];
            var totalPlayer = [];
            var time = [];
            if(result.length>0){
                for(var i=0;i <result.length;i++){
                    hall.push(result[i].hall);
                    gameRoom.push(result[i].gameRoom);
                    totalPlayer.push(result[i].totalPlayer);
                    var newTime = new Date(result[i].insertTime);
                    time.push(newTime.Format("yyyy-MM-dd hh:mm:ss").toString().substring(11,16));
                    PlayerDataLine(hall,gameRoom,time,totalPlayer);
                }
            }else {
                PlayerDataLine(hall,gameRoom,time,totalPlayer);
            }
        }
    });
}
function PlayerDataLine(hall,gameRoom,time,totalPlayer) {
    var myChartTotal = echarts.init(document.getElementById('totalData'));
    var optionTotal = {
        title: {
            text:hallTitle[5],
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
            extraCssText:'width:200px;height:150px;background:#6a7985;'
        },
        legend: {
            data:[hallTitle[0],hallTitle[1],hallTitle[2]],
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
            data: time,
            axisLine:{
                lineStyle:{
                    color:'#7658b9',
                }
            },
        },
        yAxis: {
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
                name:hallTitle[0],
                type:'line',
                data:gameRoom,
                itemStyle:{
                    normal:{
                        lineStyle:{
                            width:2,
                            type:'solid'  //'dotted'虚线 'solid'实线
                        }
                    }
                },
                smooth: true
            },
            {
                name:hallTitle[1],
                type:'line',
                data:hall,
                itemStyle:{
                    normal:{
                        lineStyle:{
                            width:2,
                            color:'#fbb450',
                            type:'solid'  //'dotted'虚线 'solid'实线
                        }
                    }
                },
                smooth: true
            },
            {
                name:hallTitle[2],
                type:'line',
                data:totalPlayer,
                itemStyle:{
                    normal:{
                        lineStyle:{
                            width:2,
                            type:'solid',  //'dotted'虚线 'solid'实线
                            color:'green'
                        }
                    }
                },
                smooth: true
            }
        ]
    };
    myChartTotal.setOption(optionTotal);
}

function picture() {
    var data = {
        "chart": [{
            month: hallTitle[0],
            value: userInGameNum[0],
        }, {
            month: hallTitle[1],
            value: userInHall[0],
        }, {
            month: hallTitle[3],
            value: superUser[0],
        }]
    }
    var xAxisMonth = [],
        barData = [],
        lineData = [];
    for (var i = 0; i < data.chart.length; i++) {
        xAxisMonth.push(data.chart[i].month);
        barData.push({
            "name": xAxisMonth[i],
            "value": data.chart[i].value
        });
        lineData.push({
            "name": xAxisMonth[i],
            "value": data.chart[i].ratio
        });
    }
    var option = {
        backgroundColor: "#F8F9FA",
        title: '',
        grid: {
            top: '24%',
            left: '7%',
            bottom: '6%',
            containLabel: true
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'none'
            },
            formatter: function(params) {
                return params[0]["data"].name + "<br/>" + hallTitle[4] + params[1]["data"].value + "<br/>"
            }
        },
        xAxis: [{
            type: 'category',
            show: false,
            data: [hallTitle[0],hallTitle[1], hallTitle[3]],
            axisLabel: {
                textStyle: {
                    color: '#7658b9'
                }
            }
        },
            {
                type: 'category',
                position: "bottom",
                data: xAxisMonth,
                boundaryGap: true,
                // offset: 40,
                axisTick: {
                    show: false
                },
                axisLine: {
                    show: false
                },
                axisLabel: {
                    textStyle: {
                        color: '#7658b9'
                    }
                }
            }

        ],
        yAxis: [{
            show: true,
            offset: 30,
            splitLine: {
                show: false,
                lineStyle: {
                    color: "rgba(47,19,111)"
                }
            },
            axisTick: {
                show: false
            },
            axisLine: {
                show: true
            },
            axisLabel: {
                show: true,
                color: '#7658b9'
            }
        }, {
            show: false,
            type: "value",
            name: "合格率(%)",
            nameTextStyle: {
                color: '#ccc'
            },
            axisLabel: {
                color: '#ccc'
            },
            splitLine: {
                show: false
            },
            axisLine: {
                show: false
            },
            axisTick: {
                show: false
            }
        }],
        color: ['#e54035'],
        series: [{
            name: '训练人次',
            type: 'pictorialBar',
            xAxisIndex: 1,
            barCategoryGap: '-80%',
            // barCategoryGap: '-5%',
            symbol: 'path://d="M150 50 L130 130 L170 130  Z"',
            itemStyle: {
                normal: {
                    color: function(params) {
                        var colorList = [
                            'rgba(13,177,205,0.8)', 'rgba(29,103,182,0.6)',
                            'rgba(13,177,205,0.8)', 'rgba(29,103,182,0.6)',
                            'rgba(13,177,205,0.8)', 'rgba(29,103,182,0.6)'
                        ];
                        return colorList[params.dataIndex];
                    },
                    label: {
                        show: true, //开启显示
                        position: 'top', //在上方显示
                        textStyle: { //數值样式
                            color: '#7658b9',
                            fontSize: 16
                        }
                    }
                },
                emphasis: {
                    opacity: 1
                }
            },
            data: barData,
        },
            {
                symbol: 'image://data:image/png;base64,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',
                symbolSize: 42,
                name: "完成率",
                type: "line",
                yAxisIndex: 1,
                data: lineData,
                itemStyle: {
                    normal: {
                        borderWidth: 5,
                        color: {
                            colorStops: [{
                                offset: 0,
                                color: '#821eff'
                            },
                                {
                                    offset: 1,
                                    color: '#204fff'
                                }
                            ],
                        }
                    }
                }
            }
        ]
    }

    myChart.setOption(option);

    for (var i=0;i<serverList.length;i++){
        for (var j=0;j<DataInfo.length;j++){
            if (serverList[i].GameID == DataInfo[j].GameID){
                //单房间使用
                // serverList[i].num=DataInfo[j].num;

                //多房间使用
                if (DataInfo[j].SortID == 1){
                    serverList[i].num1=DataInfo[j].num1;
                } else if (DataInfo[j].SortID == 2){
                    serverList[i].num2=DataInfo[j].num2;
                } else if (DataInfo[j].SortID == 3){
                    serverList[i].num3=DataInfo[j].num3;
                }
            }
        }
    }
    var bottomTitle = [];
    var dataLv1 = [];
    var dataLv2 = [];
    var dataLv3 = [];
    for (var i=0;i<serverList.length;i++){
        if (languageNow == 0){
            bottomTitle.push(serverList[i].ServerName);
        } else {
            bottomTitle.push(serverList[i].ServerNameEN);
        }

        // if (serverList[i].num != null){
        //     dataLv1.push(serverList[i].num);
        // }else {
        //     dataLv1.push("");
        // }

        //多房間使用代码
        if (serverList[i].num1 != null){
            dataLv1.push(serverList[i].num1);
        }else {
            dataLv1.push("");
        }
        if (serverList[i].num2 != null){
            dataLv2.push(serverList[i].num2);
        }else {
            dataLv2.push("");
        }
        if (serverList[i].num3 != null){
            dataLv3.push(serverList[i].num3);
        }else {
            dataLv3.push("");
        }
    }

    var option1 = {
        color: ['#003366'],
        //多房间时使用
        color: ['#003366', '#006699', '#4cabce'],
        title: {
            text: areaTitle,
            textStyle: {
                //文字颜色
                color: '#7658b9',
            }
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            }
        },
        legend: {
            show:true,
            // data: ['LV-1']

            //多房间时使用
            data: ['LV-1', 'LV-2', 'LV-3']
        },
        //设置canvas内部表格的内距
        grid:{
            x:30,
            y:50,
            x2:60,
            y2:100,
        },
        toolbox: {
            show: false,
            orient: 'vertical',
            left: 'right',
            top: 'center',
            feature: {
                mark: {show: true},
                dataView: {show: true, readOnly: false},
                magicType: {show: true, type: ['line', 'bar', 'stack', 'tiled']},
                restore: {show: true},
                saveAsImage: {show: true}
            }
        },
        calculable: true,
        xAxis: [
            {
                type: 'category',
                axisTick: {show: false},
                data: bottomTitle,
                axisLabel:{
                    interval:0,//横轴信息全部显示
                    rotate:-30,//-15度角倾斜显示
                    show: true,
                    textStyle: {
                        fontSize : 14      //更改坐标轴文字大小
                    }
                },
            }
        ],
        yAxis: [
            {
                type: 'value'
            }
        ],
        series: [
            {
                name: 'LV-1',
                type: 'bar',
                barGap: '5%',
                data: dataLv1,
                label: {
                    show: true, //开启显示
                    position: 'top', //在上方显示
                    textStyle: { //数值样式
                        color: '#7658b9',
                        fontSize: 16
                    }
                },
            },

            //对房间时使用
            {
                name: 'LV-2',
                type: 'bar',
                barGap: '5%',
                data: dataLv2,
                label: {
                    show: true, //开启显示
                    position: 'top', //在上方显示
                    textStyle: { //数值样式
                        color: '#7658b9',
                        fontSize: 16
                    }
                },
            },
            {
                name: 'LV-3',
                type: 'bar',
                barGap: '5%',
                data: dataLv3,
                label: {
                    show: true, //开启显示
                    position: 'top', //在上方显示
                    textStyle: { //数值样式
                        color: '#7658b9',
                        fontSize: 16
                    }
                }
            }
        ]
    };

    // 使用刚指定的配置项和数据显示图表。
    myChart1.setOption(option1);
}

