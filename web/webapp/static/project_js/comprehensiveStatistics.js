$(function () {
    getData();
    getUserInfo();
    createAnIos();
    createPie();
});

function getData() {
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/comprehensiveStatistics/comprehensiveStatisticsInfo/getComprehensiveData",
        success: function (result) {
            $("#sevenDay").html((result.SenvenDayActiveUser==null||result.SenvenDayActiveUser=="")?0:result.SenvenDayActiveUser);
            $("#onlineUser").html((result.onlineUser==null||result.onlineUser=="")?0:result.onlineUser);
            $("#efficacyUsers").html((result.efficacyUsers==null||result.efficacyUsers=="")?0:result.efficacyUsers);
            $("#newuser").html((result.newuser==null||result.newuser=="")?0:result.newuser);
            //0繁体中文,1英语
            if (result.language == 0){
                $(".EN").each(function () {
                    $(this).removeClass("language-dis").addClass("language-dis")
                })

                $(".CN").each(function () {
                    $(this).removeClass("language-dis")
                })
            }else if(result.language == 1){
                $(".EN").each(function () {
                    $(this).removeClass("language-dis")
                })

                $(".CN").each(function () {
                    $(this).removeClass("language-dis").addClass("language-dis")
                })
            }
        }
    });
}

function getUserInfo() {
     time = new Array();
     newUser = new Array();
     efficacyUsers = new Array();
     activeUser = new Array();
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/comprehensiveStatistics/comprehensiveStatisticsInfo/querySevenData",
        success: function (result) {
           for(var i=0;i<result.need.length;i++){
               time.push(result.need[i].everyDay);
               newUser.push(result.need[i].newUser);
               efficacyUsers.push(result.need[i].efficacyUsers);
               activeUser.push(result.need[i].activeUser);
           }
            //0繁体中文,1英语
            if (result.language == 0){
                var nameList = ['新增玩家','登錄玩家','活躍玩家'];
                var text = '玩家走勢';
                create(nameList,text);
            }else if(result.language == 1){
                var nameList = ['New Registration','Login Player','Active Player'];
                var text = 'Recent Player Count';
                create(nameList,text);
            }
        }
    });

    function create(nameList,text) {
        var myChart = echarts.init(document.getElementById("flot-line-chart-moving"));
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
                    data:newUser,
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
                    name:nameList[1],
                    type:'line',
                    data:efficacyUsers,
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
                    name:nameList[2],
                    type:'line',
                    data:activeUser,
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
        myChart.setOption(option);
    }
}

function createAnIos() {
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/comprehensiveStatistics/comprehensiveStatisticsInfo/queryIosAnData",
        success: function (result) {
            var day = [];
            var ios = [];
            var android = [];
            for(var i=0;i<result.need.length;i++){
                day.push(result.need[i].everyDate);
                android.push(result.need[i].Androiduser);
                ios.push(result.need[i].iosuser);
            }
            //0繁体中文,1英语
            if (result.language == 0){
                var nameList = ['IOS用戶','安卓用戶'];
                var text = '登录用戶';
                efficAnIos(day,android,ios,text,nameList);
            }else if(result.language == 1){
                var nameList = ['IOS User','Android User'];
                var text = 'Login User';
                efficAnIos(day,android,ios,text,nameList);
            }

        }
    });
}

function createPie() {
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/comprehensiveStatistics/comprehensiveStatisticsInfo/queryPieData",
        success: function (result) {
            //0繁体中文,1英语
            if (result.language == 0){
                var nameList = ['IOS','安卓'];
                var text = '登錄玩家平台佔比';
                var name = '訪問來源';
                dataPie(result.need.AndroiduserSum,result.need.iosuserSum,text,nameList,name);
            }else if(result.language == 1){
                var nameList = ['IOS','Android'];
                var text = 'Login player Ratio';
                var name = 'Access Source';
                dataPie(result.need.AndroiduserSum,result.need.iosuserSum,text,nameList,name);
            }

        }
    });
}

function efficAnIos(day,android,ios,text,nameList) {
    var myChart = echarts.init(document.getElementById("newUserMb"));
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
            data: day,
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
                data:ios,
                itemStyle:{
                    normal:{
                        lineStyle:{
                            width:2,
                            color:'#f74d4d',
                            type:'solid'  //'dotted'虚线 'solid'实线
                        }
                    }
                },
                smooth: true
            },
            {
                name:nameList[1],
                type:'line',
                data:android,
                itemStyle:{
                    normal:{
                        lineStyle:{
                            width:2,
                            color:'#28b779',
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

function dataPie(AndroiduserSum,iosuserSum,text,nameList,name) {
    var myChartCompare = echarts.init(document.getElementById("newUserCompare"));
    var optionCompare = {
        backgroundColor: '#F4F3F5',//背景色
        title : {
            text:text ,
            x:'center',
            textStyle:{
                //文字颜色
                color:'#7658b9',
            }
        },
        tooltip : {
            trigger: 'item',
            formatter: "{a} <br/>{b} : {c} ({d}%)"
        },
        legend: {
            orient : 'vertical',
            x : 'left',
            data:nameList,
            textStyle: {
                color: '#7658b9'
            }
        },
        toolbox: {
            show : true,
            feature : {
                mark : {show: true},
                dataView : {show: true, readOnly: false},
                magicType : {
                    show: true,
                    type: ['pie', 'funnel'],
                    option: {
                        funnel: {
                            x: '25%',
                            width: '50%',
                            funnelAlign: 'center',
                            max: 1548
                        }
                    }
                },
            }
        },
        calculable : true,
        series : [
            {
                name:name,
                type:'pie',
                radius : ['50%', '70%'],
                itemStyle : {
                    normal : {
                        label : {
                            show : false
                        },
                        labelLine : {
                            show : false
                        }
                    },
                    emphasis : {
                        label : {
                            show : true,
                            position : 'center',
                            textStyle : {
                                fontSize : '30',
                                fontWeight : 'bold'
                            }
                        }
                    }
                },
                data:[
                    {value:iosuserSum, name:nameList[0]},
                    {value:AndroiduserSum, name:nameList[1]}
                ]
            }
        ],
        color:['#b92f2f','#1467b7']
    };
    // var optionCompare = {
    //     title : {
    //         text: '登錄玩家平台占比',
    //         x:'center',
    //         Color:'white'
    //     },
    //     tooltip : {
    //         trigger: 'item',
    //         formatter: "{a} <br/>{b} : {c} ({d}%)"
    //     },
    //     legend: {
    //         orient: 'vertical',
    //         left: 'left',
    //         data: ['IOS','安卓']
    //     },
    //     series : [
    //         {
    //             name: '访问来源',
    //             type: 'pie',
    //             radius : '55%',
    //             center: ['50%', '60%'],
    //             data:[
    //                 {value:iosuserSum, name:'IOS'},
    //                 {value:AndroiduserSum, name:'安卓'}
    //             ],
    //             itemStyle: {
    //
    //                 emphasis: {
    //                     shadowBlur: 10,
    //                     shadowOffsetX: 0,
    //                     shadowColor: 'rgba(0, 0, 0, 0.5)'
    //                 }
    //             }
    //         }
    //     ],
    //     color:['#f74d4d','#28b779']
    // };
    myChartCompare.setOption(optionCompare);
}
