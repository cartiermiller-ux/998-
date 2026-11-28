/*红色条为封号玩家,绿色为至尊玩家*/
var languageNow = 0;
var languageDate = 'zh-CN';
var languageTable = 'zh-CN';
$(".EN").each(function () {
    $(this).removeClass("language-dis").addClass("language-dis")
})

$(".CN").each(function () {
    $(this).removeClass("language-dis").addClass("language-dis")
})
$.ajax({
    type: "post",
    url: ctx+ "/GameRoomPlayer/GameRoom/language",
    dataType: "json",
    success: function(data){
        languageNow = data.language;
        if (languageNow == 0){
            languageDate = 'zh-CN';
            languageTable = 'zh-CN'
        }else if(languageNow == 1){
            languageDate = 'en';
            languageTable = 'en-US'
        }
        //1.初始化Table
        var oTable = new TableInit1(data.language);
        oTable.Init();
        DatetimeBegin(languageDate);
    }
});
//查詢
$("#query").unbind().click(function () {
    var queryInfo1 = TableInit1(languageDate);
    queryInfo1.Init();
});

//重置查詢框
$("#reset").unbind().click(function () {
    $("#begindate").val("")
})

function toPage() {
    var pageNum = $("#pageNum").val();
    if (pageNum) {
        $('#maintable1').bootstrapTable('selectPage', parseInt(pageNum));
    }
};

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

function changeNumDateFormat(value) {
    if(value == null || value ==""){
        value= 0;
    }
    var text = value + "";
    var re=/(?=(?!\b)(\d{3})+$)/g; //分割數字 1,000
    text = text.replace(re,",");
    return text;
}

var TableInit1 = function (language) {
    //0繁体中文,1英语
    var title=[];
    if (language == 0){
        $("#begindate").html("搜索日期");
        $("#query").html("查詢");
        $("#reset").html("重置");

        $(".EN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis")
        })
        title= ['遊戲名稱','玩家贏人數','玩家輸人數','游戏玩家数量','玩家贏次數','玩家輸次數','玩家游戏總次数']
    }else if(language == 1){
        $("#begindate").html("Search Date");
        $("#query").html("Inquire");
        $("#reset").html("Reset");

        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })
        title= ['Game Name','Player Wins','Player Loses','Total User Number','Win Times','Lose Times','Total Play Times'];
    }
    var oTableInit = new Object(title);
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable1').bootstrapTable('destroy');
        $('#maintable1').bootstrapTable({
            url:ctx+ '/GameRoomPlayer/GameRoom/queryGameInfo',         //請求后台的URL（*）
            method: 'get',                      //請求方式（*）
            toolbar: '#toolbar',                //工具按钮用哪个容器
            striped: true,                      //是否显示行间隔色
            cache: false,                       //是否使用缓存，默认为true，所以一般情况下需要設置一下这个属性（*）
            pagination: true,                   //是否显示分页（*）
            locale:languageTable,
            sortable: true,                     //是否启用排序
            sortOrder: "asc",                   //排序方式
            detailView: true,                   //父子表
            queryParams: oTableInit.queryParams,//传递参數（*）
            sidePagination: "client",           //分页方式：client客户端分页，server服务端分页（*）
            pageNumber:1,                       //初始化加载第一页，默认第一页
            pageSize: 200,                       //每页的记录行數（*）
            pageList: [200, 300],               //可供選擇的每页的行數（*）
            search: false,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            strictSearch: true,
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            height: 1400,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "GameID",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            columns: [  {
                field: 'GameID',
                title: 'GameID',
                align: 'center'
            },{
                field: 'GameName',
                title: title[0],
                align: 'center',
                events:operateEvents,
                formatter:bFormatter
            }, {
                field: 'RoomWinPlayerNum',
                title: title[1],
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            }, {
                field: 'RoomLosePlayerNum',
                title: title[2],
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            }, {
                field: 'RoomPlayerNum',
                title: title[3],
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            }, {
                field: 'RoomWinTimesNum',
                title: title[4],
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            }, {
                field: 'RoomLoseTimesNum',
                title: title[5],
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            }, {
                field: 'RoomTimesNum',
                title: title[6],
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            }
            ],
            //注册加载子表的事件。注意下这里的三个参数！
            onExpandRow: function (index, row, $detail) {
                initSubTable(index, row, $detail);
            }
        });
        $('#maintable1').bootstrapTable('hideColumn', 'GameID');
        //初始化子表格(无线循环)
        initSubTable = function (index, row, $detail) {
            var parentid = row.GameID;
            var title1=[];
            if (language == 0){
               title1 = ['游戏房間','玩家贏人數','玩家輸人數','游戏玩家数量','玩家贏次數','玩家輸次數','玩家游戏總次数']
            }else if(language == 1){
                title1 = ['Game Room','Player Wins','Player Loses','Total User Number','Win Times','Lose Times','Total Play Times'];
            }
            var cur_table = $detail.html('<table></table>').find('table');
            $(cur_table).bootstrapTable({
                url: ctx+ '/GameRoomPlayer/GameRoom/queryGameInfoDetail',
                method: 'get',
                queryParams: { GameID: parentid,everyDay:$("#begindate").val() },
                ajaxOptions: { GameID: parentid,everyDay:$("#begindate").val() },
                uniqueId: "serverID",
                striped: true, //是否显示行间隔色
                pagination: true,//显示分页
                sidePagination: "client",
                pageNumber:1,
                pageSize: 15,
                pageList: [10, 25],
                uniqueId: "RoomGame",                     //每一行的唯一标识，一般为主键列
                columns: [{
                    field: 'RoomGame',
                    title: title1[0],
                    events:operateEvents,
                    formatter:aFormatter
                }, {
                    field: 'RoomWinPlayerNum',
                    title: title1[1],
                    align: 'center',
                    formatter: function (value, row, index) {
                        return changeNumDateFormat(value)
                    }
                }, {
                    field: 'RoomLosePlayerNum',
                    title: title1[2],
                    align: 'center',
                    formatter: function (value, row, index) {
                        return changeNumDateFormat(value)
                    }
                }, {
                    field: 'RoomPlayerNum',
                    title: title1[3],
                    align: 'center',
                    formatter: function (value, row, index) {
                        return changeNumDateFormat(value)
                    }
                }, {
                    field: 'RoomWinTimesNum',
                    title: title1[4],
                    align: 'center',
                    formatter: function (value, row, index) {
                        return changeNumDateFormat(value)
                    }
                }, {
                    field: 'RoomLoseTimesNum',
                    title: title1[5],
                    align: 'center',
                    formatter: function (value, row, index) {
                        return changeNumDateFormat(value)
                    }
                }, {
                    field: 'RoomTimesNum',
                    title: title1[6],
                    align: 'center',
                    formatter: function (value, row, index) {
                        return changeNumDateFormat(value)
                    }
                }]
            });
            $(cur_table).bootstrapTable('hideColumn', 'ServerID');
        };
    };

    //得到查詢的参數
    oTableInit.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            everyDay:$("#begindate").val()
        };
        return temp;
    };
    return oTableInit;
};

//超链接弹框
function aFormatter(value,row,index) {
    return[
        '<a id="manager"  data-am-modal="{target: \'#myModal\', closeViaDimmer: 0}" type="button" >'+value+'</a>'
    ].join("")
}

function bFormatter(value,row,index){
    return[
        '<a id="managerMain"  data-am-modal="{target: \'#myModal2\', closeViaDimmer: 0}" type="button" >'+value+'</a>'
    ].join("")
}

//状态判断
window.operateEvents = {
    "click #manager":function(e,value,row,index){
        $.ajax({
            type: "post",
            url: ctx+ '/GameRoomPlayer/GameRoom/querySingleRoomInfo',
            dataType: "json",
            data:{ServerID:row.serverID},
            success: function(data){
                $("#gameName").html(row.RoomGame);
                var nameList = [];
                var nameTimes = [];
                if(languageNow == 0){
                    nameList = ['玩家贏人數','玩家輸人數'];
                    nameTimes= ['玩家贏次數','玩家輸次數'];
                }else if(languageNow == 1){
                    nameList = ['Player Wins','Player Loses'];
                    nameTimes = ['Win Times','Lose Times'];
                }
                var RoomWinPlayerNumList = [];
                var RoomLosePlayerNumList = [];
                var RoomWinTimesNumList = [];
                var RoomLoseTimesNumList = [];
                var time = []
                for(var i=0;i<data.length; i++){
                    RoomWinPlayerNumList.push(data[i].RoomWinPlayerNum)
                    RoomLosePlayerNumList.push(data[i].RoomLosePlayerNum)
                    RoomWinTimesNumList.push(data[i].RoomWinTimesNum)
                    RoomLoseTimesNumList.push(data[i].RoomLoseTimesNum)
                    time.push(changeDateFormat(data[i].totalDate))
                }

                WinLosePlayerLine(time,RoomWinPlayerNumList,RoomLosePlayerNumList,nameList,row.RoomGame);
                WinLoseTimesLine(time,RoomWinTimesNumList,RoomLoseTimesNumList,nameTimes,row.RoomGame)
            }
        });
    },

    "click #managerMain":function(e,value,row,index){
        $.ajax({
            type: "post",
            url: ctx+ '/GameRoomPlayer/GameRoom/queryTotalRoomInfo',
            dataType: "json",
            data:{GameID:row.GameID},
            success: function(data){
                $("#gameNameMain").html(row.GameName);
                var nameList = [];
                var nameTimes = [];
                if(languageNow == 0){
                    nameList = ['玩家贏人數','玩家輸人數'];
                    nameTimes= ['玩家贏次數','玩家輸次數'];
                }else if(languageNow == 1){
                    nameList = ['Player Wins','Player Loses'];
                    nameTimes = ['Win Times','Lose Times'];
                }
                var RoomWinPlayerNumList = [];
                var RoomLosePlayerNumList = [];
                var RoomWinTimesNumList = [];
                var RoomLoseTimesNumList = [];
                var time = []
                for(var i=0;i<data.length; i++){
                    RoomWinPlayerNumList.push(data[i].RoomWinPlayerNum)
                    RoomLosePlayerNumList.push(data[i].RoomLosePlayerNum)
                    RoomWinTimesNumList.push(data[i].RoomWinTimesNum)
                    RoomLoseTimesNumList.push(data[i].RoomLoseTimesNum)
                    time.push(changeDateFormat(data[i].totalDate))
                }

                WinLosePlayerLineMain(time,RoomWinPlayerNumList,RoomLosePlayerNumList,nameList,row.GameName);
                WinLoseTimesLineMain(time,RoomWinTimesNumList,RoomLoseTimesNumList,nameTimes,row.GameName)
            }
        });
    }
}

function WinLosePlayerLine(time,RoomWinPlayerNumList,RoomLosePlayerNumList,nameList,text) {
    var myChart = echarts.init(document.getElementById("WinLosePlayerDate"));
    var option = {
        title: {
            text:text,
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
            data:nameList,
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
                name:nameList[0],
                type:'line',
                data:RoomWinPlayerNumList,
                itemStyle:{
                    normal:{
                        lineStyle:{
                            width:2,
                            type:'solid' //'dotted'虚线 'solid'实线
                        }
                    }
                },
                smooth: true
            },
            {
                name:nameList[1],
                type:'line',
                data:RoomLosePlayerNumList,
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
            }
        ]
    };
    myChart.setOption(option);
}

function WinLoseTimesLine(time,RoomWinTimesNumList,RoomLoseTimesNumList,nameTimesList,text) {
    var myChart = echarts.init(document.getElementById("WinLoseTimesDate"));
    var option = {
        title: {
            text:text,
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
            data:nameTimesList,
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
        series: [{
                name:nameTimesList[0],
                type:'line',
                data:RoomWinTimesNumList,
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
                name:nameTimesList[1],
                type:'line',
                data:RoomLoseTimesNumList,
                itemStyle:{
                    normal:{
                        lineStyle:{
                            width:2,
                            type:'solid'  //'dotted'虚线 'solid'实线
                        }
                    }
                },
                smooth: true
            }
        ]
    };
    myChart.setOption(option);
}

function WinLosePlayerLineMain(time,RoomWinPlayerNumList,RoomLosePlayerNumList,nameList,text) {
    var myChart = echarts.init(document.getElementById("WinLosePlayerDateMain"));
    var option = {
        title: {
            text:text,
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
            data:nameList,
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
                name:nameList[0],
                type:'line',
                data:RoomWinPlayerNumList,
                itemStyle:{
                    normal:{
                        lineStyle:{
                            width:2,
                            type:'solid' //'dotted'虚线 'solid'实线
                        }
                    }
                },
                smooth: true
            },
            {
                name:nameList[1],
                type:'line',
                data:RoomLosePlayerNumList,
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
            }
        ]
    };
    myChart.setOption(option);
}

function WinLoseTimesLineMain(time,RoomWinTimesNumList,RoomLoseTimesNumList,nameTimesList,text) {
    var myChart = echarts.init(document.getElementById("WinLoseTimesDateMain"));
    var option = {
        title: {
            text:text,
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
            data:nameTimesList,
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
        series: [{
            name:nameTimesList[0],
            type:'line',
            data:RoomWinTimesNumList,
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
                name:nameTimesList[1],
                type:'line',
                data:RoomLoseTimesNumList,
                itemStyle:{
                    normal:{
                        lineStyle:{
                            width:2,
                            type:'solid'  //'dotted'虚线 'solid'实线
                        }
                    }
                },
                smooth: true
            }
        ]
    };
    myChart.setOption(option);
}