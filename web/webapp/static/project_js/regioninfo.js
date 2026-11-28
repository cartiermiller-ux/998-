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
    $("#searchChange").val("0");
    $("#region").val("");
});

$("#query").unbind().click(function () {
    getfilerun();
    getfilerunRegister();
    if($("#searchChange").val() == 0){
        getUserInfoSeven();
    }else if($("#searchChange").val() == 1){
        getUserInfoFif()
    }else if($("#searchChange").val() == 2){
        getUserInfoMonth()
    }
});


DatetimeBegin();
function DatetimeBegin() {
    $('#datetimepicker1').datetimepicker({
        language: 'zh-CN',//显示中文
        format: 'yyyy-mm-dd',//显示格式
        minView: "month",//設置只显示到月份
        autoclose: true,//选中自动关闭
        todayBtn: true,//显示今日按钮
        locale: moment.locale('zh-cn')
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

var userRegion = [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0];

function getfilerun() {
    $.ajax({
        type : "POST",  //提交方式
        url : ctx+"/analysispay/regioninfo/queryRegion",//路径
        data : {begindate:$("#begindate").val()},//數据，这里使用的是Json格式进行传输
        success : function(result) {//返回數据根據结果进行相应的处理
            userRegion = [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0];
            for(var i=0;i<result.length;i++){
                if(result[i].region == "北京"){
                    userRegion[0] += result[i].nums;
                }else if(result[i].region == "四川"){
                    userRegion[1] += result[i].nums;
                }else if(result[i].region == "重慶"){
                    userRegion[2] += result[i].nums;
                }else if(result[i].region == "天津"){
                    userRegion[3] += result[i].nums;
                }else if(result[i].region == "河北"){
                    userRegion[4] += result[i].nums;
                }else if(result[i].region == "山西"){
                    userRegion[5] += result[i].nums;
                }else if(result[i].region == "貴州"){
                    userRegion[6] += result[i].nums;
                }else if(result[i].region == "雲南"){
                    userRegion[7] += result[i].nums;
                }else if(result[i].region == "遼寧"){
                    userRegion[8] += result[i].nums;
                }else if(result[i].region == "吉林"){
                    userRegion[9] += result[i].nums;
                }else if(result[i].region == "黑龍江"){
                    userRegion[10] += result[i].nums;
                }else if(result[i].region == "上海"){
                    userRegion[11] += result[i].nums;
                }else if(result[i].region == "江蘇"){
                    userRegion[12] += result[i].nums;
                }else if(result[i].region == "浙江"){
                    userRegion[13] += result[i].nums;
                }else if(result[i].region == "安徽"){
                    userRegion[14] += result[i].nums;
                }else if(result[i].region == "福建"){
                    userRegion[15] += result[i].nums;
                }else if(result[i].region == "江西"){
                    userRegion[16] += result[i].nums;
                }else if(result[i].region == "山東"){
                    userRegion[17] += result[i].nums;
                }else if(result[i].region == "河南"){
                    userRegion[18] += result[i].nums;
                }else if(result[i].region == "湖北"){
                    userRegion[19] += result[i].nums;
                }else if(result[i].region == "湖南"){
                    userRegion[20] += result[i].nums;
                }else if(result[i].region == "廣東"){
                    userRegion[21] += result[i].nums;
                }else if(result[i].region == "廣西"){
                    userRegion[22] += result[i].nums;
                }else if(result[i].region == "海南"){
                    userRegion[23] += result[i].nums;
                }else if(result[i].region == "西藏"){
                    userRegion[24] += result[i].nums;
                }else if(result[i].region == "陝西"){
                    userRegion[25] += result[i].nums;
                }else if(result[i].region == "內蒙古"){
                    userRegion[26] += result[i].nums;
                }else if(result[i].region == "甘肅"){
                    userRegion[27] += result[i].nums;
                }else if(result[i].region == "青海"){
                    userRegion[28] += result[i].nums;
                }else if(result[i].region == "寧夏"){
                    userRegion[29] += result[i].nums;
                }else if(result[i].region == "新疆"){
                    userRegion[30] += result[i].nums;
                }else if(result[i].region == "台灣"){
                    userRegion[31] += result[i].nums;
                }else if(result[i].region == "香港"){
                    userRegion[32] += result[i].nums;
                }else if(result[i].region == "澳門"){
                    userRegion[33] += result[i].nums;
                }else{
                    userRegion[34] += result[i].nums;
                }
            }
            picture();
        }
    });
}

var registerRegion = [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0];

function getfilerunRegister() {
    $.ajax({
        type : "POST",  //提交方式
        url : ctx+"/analysispay/regioninfo/queryRegisterRegion",//路径
        data : {begindate:$("#begindate").val()},//數据，这里使用的是Json格式进行传输
        success : function(result) {//返回數据根據结果进行相应的处理
            registerRegion = [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0];
            for(var i=0;i<result.length;i++){
                if(result[i].region == "北京"){
                    registerRegion[0] += result[i].nums;
                }else if(result[i].region == "四川"){
                    registerRegion[1] += result[i].nums;
                }else if(result[i].region == "重慶"){
                    registerRegion[2] += result[i].nums;
                }else if(result[i].region == "天津"){
                    registerRegion[3] += result[i].nums;
                }else if(result[i].region == "河北"){
                    registerRegion[4] += result[i].nums;
                }else if(result[i].region == "山西"){
                    registerRegion[5] += result[i].nums;
                }else if(result[i].region == "貴州"){
                    registerRegion[6] += result[i].nums;
                }else if(result[i].region == "雲南"){
                    registerRegion[7] += result[i].nums;
                }else if(result[i].region == "遼寧"){
                    registerRegion[8] += result[i].nums;
                }else if(result[i].region == "吉林"){
                    registerRegion[9] += result[i].nums;
                }else if(result[i].region == "黑龍江"){
                    registerRegion[10] += result[i].nums;
                }else if(result[i].region == "上海"){
                    registerRegion[11] += result[i].nums;
                }else if(result[i].region == "江蘇"){
                    registerRegion[12] += result[i].nums;
                }else if(result[i].region == "浙江"){
                    registerRegion[13] += result[i].nums;
                }else if(result[i].region == "安徽"){
                    registerRegion[14] += result[i].nums;
                }else if(result[i].region == "福建"){
                    registerRegion[15] += result[i].nums;
                }else if(result[i].region == "江西"){
                    registerRegion[16] += result[i].nums;
                }else if(result[i].region == "山東"){
                    registerRegion[17] += result[i].nums;
                }else if(result[i].region == "河南"){
                    registerRegion[18] += result[i].nums;
                }else if(result[i].region == "湖北"){
                    registerRegion[19] += result[i].nums;
                }else if(result[i].region == "湖南"){
                    registerRegion[20] += result[i].nums;
                }else if(result[i].region == "廣東"){
                    registerRegion[21] += result[i].nums;
                }else if(result[i].region == "廣西"){
                    registerRegion[22] += result[i].nums;
                }else if(result[i].region == "海南"){
                    registerRegion[23] += result[i].nums;
                }else if(result[i].region == "西藏"){
                    registerRegion[24] += result[i].nums;
                }else if(result[i].region == "陝西"){
                    registerRegion[25] += result[i].nums;
                }else if(result[i].region == "內蒙古"){
                    registerRegion[26] += result[i].nums;
                }else if(result[i].region == "甘肅"){
                    registerRegion[27] += result[i].nums;
                }else if(result[i].region == "青海"){
                    registerRegion[28] += result[i].nums;
                }else if(result[i].region == "寧夏"){
                    registerRegion[29] += result[i].nums;
                }else if(result[i].region == "新疆"){
                    registerRegion[30] += result[i].nums;
                }else if(result[i].region == "台灣"){
                    registerRegion[31] += result[i].nums;
                }else if(result[i].region == "香港"){
                    registerRegion[32] += result[i].nums;
                }else if(result[i].region == "澳門"){
                    registerRegion[33] += result[i].nums;
                }else{
                    registerRegion[34] += result[i].nums;
                }
            }
            registerPicture()
        }
    });
}


var timename=setInterval(getfilerun(),10000);
getfilerun();
getUserInfoSeven();
getfilerunRegister();

var myChart = echarts.init(document.getElementById('heading'));
var myChart1 = echarts.init(document.getElementById('registerregion'));



picture();
function picture() {

    var option = {
        title: {
            text:"玩家IP登錄地域分佈圖",
            textStyle:{
                //文字颜色
                color:'#7658b9',
            }
        },
        tooltip : {
            trigger: 'axis',
            axisPointer : {            // 坐标轴指示器，坐标轴触发有效
                type : 'shadow'        // 默认为直线，可选为：'line' | 'shadow'
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis : [
            {
                type : 'category',
                data : ['北京','四川','重慶','天津','河北','山西','貴州','雲南',
                    '遼寧','吉林','黑龍江','上海','江蘇','浙江','安徽','福建',
                    '江西','山東','河南','湖北','湖南','廣東','廣西','海南',
                    '西藏','陝西','內蒙古','甘肅','青海','寧夏','新疆','台灣','香港','澳門','IP'],
                axisLabel:{
                    interval:0,//横轴信息全部显示
                },
                axisLine:{
                    lineStyle:{
                        color:'#7658b9',
                    }
                },
            }
        ],
        yAxis : [
            {
                type : 'value',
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
            }
        ],
        series : [
            {
                type:'bar',
                label: {
                    normal: {
                        show: true,
                    }
                },
                itemStyle:{
                    normal:{
                        color: function (params){
                            var colorList = ['#EEB422','#EE9572','#F08080','#96CDCD','#8470FF','#6E8B3D','#7A378B','#8B5742','#9B30FF','#8B3626'];
                            return colorList[params.dataIndex];
                        }
                    }
                },
                data:userRegion
            },
        ]
    };
    myChart.setOption(option);
}

registerPicture();
function registerPicture() {
    var option = {
        title: {
            text:"玩家註冊IP地域分佈",
            textStyle:{
                //文字颜色
                color:'#7658b9',
            }
        },
        tooltip : {
            trigger: 'axis',
            axisPointer : {            // 坐标轴指示器，坐标轴触发有效
                type : 'shadow'        // 默认为直线，可选为：'line' | 'shadow'
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis : [
            {
                type : 'category',
                data : ['北京','四川','重慶','天津','河北','山西','貴州','雲南',
                    '遼寧','吉林','黑龍江','上海','江蘇','浙江','安徽','福建',
                    '江西','山東','河南','湖北','湖南','廣東','廣西','海南',
                    '西藏','陝西','內蒙古','甘肃','青海','寧夏','新疆','台灣','香港','澳門','未知IP'],
                axisLabel:{
                    interval:0,//横轴信息全部显示
                },
                axisLine:{
                    lineStyle:{
                        color:'#7658b9',
                    }
                },
            }
        ],
        yAxis : [
            {
                type : 'value',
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
            }
        ],
        series : [
            {
                type:'bar',
                label: {
                    normal: {
                        show: true,
                    }
                },
                itemStyle:{
                    normal:{
                        color: function (params){
                            var colorList = ['#EEB422','#EE9572','#F08080','#96CDCD','#8470FF','#6E8B3D','#7A378B','#8B5742','#9B30FF','#8B3626'];
                            return colorList[params.dataIndex];
                        }
                    }
                },
                data:registerRegion
            },
        ]
    };
    myChart1.setOption(option);
}


$("#searchChange").bind("change",function(){
    if($(this).val() == 0){
        getUserInfoSeven();
    }else if($(this).val() == 1){
        getUserInfoFif()
    }else if($(this).val() == 2){
        getUserInfoMonth()
    }
});

function getUserInfoSeven() {
   var time = [];
   var newUser = [];
    var regionView = "";
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/analysispay/regioninfo/querySevenData",
        data : {begindate:$("#begindate").val(),region:$("#region").val()},//數据，这里使用的是Json格式进行传输
        success: function (result) {
            for(var i=0;i<result.length;i++){
                time.push(result[i].everyDay);
                newUser.push(result[i].nums);
                regionView = result[i].region;
            }
            create();
        }
    });



    function create() {
        var myChart = echarts.init(document.getElementById('totalData'));
        var option = {
            title: {
                text:"玩家走势  "+ regionView,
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
                extraCssText:'width:200px;height:150px;background:rgb(48,48,48)'
            },
            legend: {
                data:['玩家人數']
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
                    name:'玩家人數',
                    type:'line',
                    data:newUser,
                    itemStyle:{
                        normal:{
                            color:'#6d5fca',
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
}

function getUserInfoFif() {
   var time = new Array();
   var newUser = new Array();
    var regionView = "";
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/analysispay/regioninfo/queryFifData",
        data : {begindate:$("#begindate").val(),region:$("#region").val()},//數据，这里使用的是Json格式进行传输
        success: function (result) {
            for(var i=0;i<result.length;i++){
                time.push(result[i].everyDay);
                newUser.push(result[i].nums);
                regionView = result[i].region;
            }
            create();
        }
    });


    function create() {
        var myChart = echarts.init(document.getElementById('totalData'));
        var option = {
            title: {
                text:"玩家走勢  "+ regionView,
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
                data:['玩家人數'],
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
                    name:'玩家人數',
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
                }
            ]
        };
        myChart.setOption(option);
    }
}

function getUserInfoMonth() {
   var time = new Array();
   var newUser = new Array();
    var regionView = "";
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/analysispay/regioninfo/queryMonthData",
        data : {begindate:$("#begindate").val(),region:$("#region").val()},//數据，这里使用的是Json格式进行传输
        success: function (result) {
            for(var i=0;i<result.length;i++){
                time.push(result[i].everyDay);
                newUser.push(result[i].nums);
                regionView = result[i].region;
            }
            create();
        }
    });


    function create() {
        var myChart = echarts.init(document.getElementById('totalData'));
        var option = {
            title: {
                text:"玩家走勢  "+ regionView
            },
            tooltip : {
                trigger: 'axis',
                position:function(p){ //其中p为当前鼠标的位置
                    return [p[0] + 10, p[1] - 10];
                },
                extraCssText:'width:200px;height:150px;background:#6a7985;'
            },
            legend: {
                data:['玩家人數']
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
                data: time
            },
            yAxis: {
                type: 'value',
            },
            series: [
                {
                    name:'玩家人數',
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
                }
            ]
        };
        myChart.setOption(option);
    }
}