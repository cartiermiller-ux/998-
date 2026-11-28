(function() {
    var poolServerId = "";

    $(".pageBtn").addClass("btn");
    function toPage() {
        var pageNum = $("#pageNum").val();
        if (pageNum) {
            $('#maintable').bootstrapTable('selectPage', parseInt(pageNum));
        }
    }

    DatetimeBegin();
    function DatetimeBegin() {
        $('#datetimepicker1').datetimepicker({
            language: 'zh-CN',//显示中文
            format: 'yyyy-mm-dd',//显示格式
            minView: "month",//設置只显示到月份
            // initialDate: new Date(),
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
    crline1ePictrue("150");
    crline1ePictrue("151");
    crline1ePictrue("152");
    crline1ePictrue("153");
    crline1ePictrue("154");

    $("#query").unbind().click(function () {
        if($("#changeType option:selected").val() == "daLaoTianGong2"){
            $(".am-g-hide").addClass("hide");
            $("#daLaoTianGong2").removeClass("hide");
            crline1ePictrue("150");
            crline1ePictrue("151");
            crline1ePictrue("152");
            crline1ePictrue("153");
            crline1ePictrue("154");
        }else if($("#changeType option:selected").val() == "liKuiPiYu"){
            $(".am-g-hide").addClass("hide");
            $("#liKuiPiYu").removeClass("hide");
            crline1ePictrue("35");
            crline1ePictrue("36");
            crline1ePictrue("37");
            crline1ePictrue("38");
            crline1ePictrue("39");
            crline1ePictrue("40");
        }else if($("#changeType option:selected").val() == "fruitTurn"){
            $(".am-g-hide").addClass("hide");
            $("#fruitTurn").removeClass("hide");
            crline1ePictrue("21");
            crline1ePictrue("22");
            crline1ePictrue("23");
            crline1ePictrue("24");
        }else if($("#changeType option:selected").val() == "carGame"){
            $(".am-g-hide").addClass("hide");
            $("#carGame").removeClass("hide");
            crline1ePictrue("26");
        }else if($("#changeType option:selected").val() == "game30"){
            $(".am-g-hide").addClass("hide");
            $("#game30").removeClass("hide");
            crline1ePictrue("27");
        }else if($("#changeType option:selected").val() == "animalsGame"){
            $(".am-g-hide").addClass("hide");
            $("#animalsGame").removeClass("hide");
            crline1ePictrue("25");
        }else if($("#changeType option:selected").val() == "lHDB"){
            $(".am-g-hide").addClass("hide");
            $("#lHDB").removeClass("hide");
            crline1ePictrue("60");
            crline1ePictrue("61");
            crline1ePictrue("62");
        }else if($("#changeType option:selected").val() == "waterBattle"){
            $(".am-g-hide").addClass("hide");
            $("#waterBattle").removeClass("hide");
            crline1ePictrue("14");
            crline1ePictrue("15");
            crline1ePictrue("16");
            crline1ePictrue("179");
        }else if($("#changeType option:selected").val() == "fightLandlord"){
            $(".am-g-hide").addClass("hide");
            $("#fightLandlord").removeClass("hide");
            crline1ePictrue("41");
        }else if($("#changeType option:selected").val() == "superLaba"){
            $(".am-g-hide").addClass("hide");
            $("#superLaba").removeClass("hide");
            crline1ePictrue("1");
            crline1ePictrue("2");
            crline1ePictrue("3");
            crline1ePictrue("4");
        }else if($("#changeType option:selected").val() == "muchMoney"){
            $(".am-g-hide").addClass("hide");
            $("#muchMoney").removeClass("hide");
            crline1ePictrue("5");
            crline1ePictrue("6");
            crline1ePictrue("7");
            crline1ePictrue("8");
        }else if($("#changeType option:selected").val() == "fourFestival"){
            $(".am-g-hide").addClass("hide");
            $("#fourFestival").removeClass("hide");
            crline1ePictrue("9");
            crline1ePictrue("10");
            crline1ePictrue("11");
            crline1ePictrue("12");
        }else if($("#changeType option:selected").val() == "cowGame"){
            $(".am-g-hide").addClass("hide");
            $("#cowGame").removeClass("hide");
            crline1ePictrue("155");
        }else if($("#changeType option:selected").val() == "goldenFlower"){
            $(".am-g-hide").addClass("hide");
            $("#goldenFlower").removeClass("hide");
            crline1ePictrue("123");
            crline1ePictrue("124");
            crline1ePictrue("125");
            crline1ePictrue("126");
        }else if($("#changeType option:selected").val() == "twentyOne"){
            $(".am-g-hide").addClass("hide");
            $("#twentyOne").removeClass("hide");
            crline1ePictrue("128");
            crline1ePictrue("129");
            crline1ePictrue("130");
        }else if($("#changeType option:selected").val() == "fourCow"){
            $(".am-g-hide").addClass("hide");
            $("#fourCow").removeClass("hide");
            crline1ePictrue("132");
            crline1ePictrue("133");
            crline1ePictrue("136");
        }else if($("#changeType option:selected").val() == "HongLouMeng"){
            $(".am-g-hide").addClass("hide");
            $("#HongLouMeng").removeClass("hide");
            crline1ePictrue("104");
            crline1ePictrue("105");
            crline1ePictrue("108");
            crline1ePictrue("111");
        }
        else if($("#changeType option:selected").val() == "NineLaBa"){
            $(".am-g-hide").addClass("hide");
            $("#NineLaBa").removeClass("hide");
            crline1ePictrue("156");
            crline1ePictrue("157");
            crline1ePictrue("158");
            crline1ePictrue("174");
        }else if($("#changeType option:selected").val() == "DragonTiger"){
            $(".am-g-hide").addClass("hide");
            $("#DragonTiger").removeClass("hide");
            crline1ePictrue("96");
            crline1ePictrue("99");
            crline1ePictrue("102");
            crline1ePictrue("177");
        }else if($("#changeType option:selected").val() == "KingFruitMachine"){
            $(".am-g-hide").addClass("hide");
            $("#KingFruitMachine").removeClass("hide");
            crline1ePictrue("87");
            crline1ePictrue("90");
            crline1ePictrue("93");
            crline1ePictrue("171");
        }else if($("#changeType option:selected").val() == "PUBG"){
            $(".am-g-hide").addClass("hide");
            $("#PUBG").removeClass("hide");
            crline1ePictrue("160");
            crline1ePictrue("161");
            crline1ePictrue("162");
            crline1ePictrue("184");
        }else if($("#changeType option:selected").val() == "LOL"){
            $(".am-g-hide").addClass("hide");
            $("#LOL").removeClass("hide");
            crline1ePictrue("166");
            crline1ePictrue("167");
            crline1ePictrue("168");
            crline1ePictrue("181");
        }else if($("#changeType option:selected").val() == "Fruit777"){
            $(".am-g-hide").addClass("hide");
            $("#Fruit777").removeClass("hide");
            crline1ePictrue("189");
            crline1ePictrue("190");
            crline1ePictrue("191");
            crline1ePictrue("192");
        }else if($("#changeType option:selected").val() == "MaryFruitMachine"){
            $(".am-g-hide").addClass("hide");
            $("#MaryFruitMachine").removeClass("hide");
            crline1ePictrue("197");
            crline1ePictrue("198");
            crline1ePictrue("199");
            crline1ePictrue("200");
        }
    });

    //重置查詢框
    $("#reset").unbind().click(function () {
        $("#begindate").val("")
    })

    function queryTotalPoolEvery(poolServerId,i) {
        $.ajax({
            type: "POST",  //提交方式
            url: ctx + "/backstage/lake/queryTotalPool",//路径
            data: {poolServerId: poolServerId},//數据，这里使用的是Json格式进行传输
            success: function (result) {//返回數据根據结果进行相应的处理
                if(result.InOutTotal == null || result.InOutTotal == ""){
                    $("#waterPool"+i).val("抽放水: " + 0);
                    $("#InOutTotal").val("抽放水: " + 0);
                }else{
                    $("#waterPool"+i).val("抽放水: " + result.InOutTotal);
                    $("#InOutTotal").val("抽放水: " + result.InOutTotal);
                }
            }
        })
    };

    function crline1ePictrue(poolServerId) {
        $.ajax({
            type : "POST",  //提交方式
            url : ctx+"/backstage/lake/lakeFile",//路径
            data : {poolServerId:poolServerId,dateTime:$("#begindate").val()},//數据，这里使用的是Json格式进行传输
            success : function(result) {//返回數据根據结果进行相应的处理
                var balanceLine = 0;
                for(var i=0;i<result.length;i++){
                    if(Object.keys(result[i]).length < 3){
                        balanceLine = result[0].balanceLine;
                    }
                }
                var list = [];
                var line1 = [];
                var line2 = [];
                var line3 = [];
                var put1 = [];
                var put2 = [];
                var put3 = [];
                var listDate = [];
                for(var i=0;i<result.length;i++){
                    if(Object.keys(result[i]).length > 1){
                        list.push(result[i].poolNum);
                        listDate.push(result[i].DateRecord);
                        if(poolServerId == "150"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "151"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "152"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "153"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "154"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "35"){
                            line1.push(15000000);
                            line2.push(10000000);
                            put1.push(25000000);
                            put2.push(50000000);
                        }else if(poolServerId == "36"){
                            line1.push(2000000);
                            line2.push(1000000);
                            put1.push(5000000);
                            put2.push(20000000);
                        }else if(poolServerId == "37"){
                            line1.push(8000000);
                            line2.push(5000000);
                            put1.push(15000000);
                            put2.push(30000000);
                        }else if(poolServerId == "38"){
                            line1.push(15000000);
                            line2.push(10000000);
                            put1.push(25000000);
                            put2.push(50000000);
                        }else if(poolServerId == "39"){
                            line1.push(80000000);
                            line2.push(50000000);
                            put1.push(120000000);
                            put2.push(300000000);
                        }else if(poolServerId == "40"){
                            line1.push(100000000);
                            line2.push(80000000);
                            put1.push(200000000);
                            put2.push(500000000);
                        }else if(poolServerId == "21"){
                            line1.push(25000000);
                            line2.push(10000000);
                            put1.push(50000000);
                            put2.push(100000000);
                        }else if(poolServerId == "22"){
                            line1.push(5000000);
                            line2.push(1000000);
                            put1.push(8000000);
                            put2.push(20000000);
                        }else if(poolServerId == "23"){
                            line1.push(8000000);
                            line2.push(5000000);
                            put1.push(10000000);
                            put2.push(30000000);
                        }else if(poolServerId == "24"){
                            line1.push(25000000);
                            line2.push(10000000);
                            put1.push(50000000);
                            put2.push(100000000);
                        }else if(poolServerId == "26"){
                            line1.push(50000000);
                            line2.push(20000000);
                            put1.push(200000000);
                            put2.push(500000000);
                        }else if(poolServerId == "27"){
                            line1.push(50000000);
                            line2.push(20000000);
                            put1.push(200000000);
                            put2.push(500000000);
                        }else if(poolServerId == "25"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "60"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "61"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "62"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "13"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "14"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "15"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "16"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "41"){
                            line1.push(100000);
                            line2.push(0);
                            put1.push(10000000);
                            put2.push(0);
                        }else if(poolServerId == "1"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "2"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "3"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "4"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "5"){
                            line1.push(50000000);
                            line2.push(25000000);
                            put1.push(100000000);
                            put2.push(200000000);
                        }else if(poolServerId == "6"){
                            line1.push(10000000);
                            line2.push(8000000);
                            put1.push(12000000);
                            put2.push(15000000);
                        }else if(poolServerId == "7"){
                            line1.push(80000000);
                            line2.push(50000000);
                            put1.push(100000000);
                            put2.push(200000000);
                        }else if(poolServerId == "8"){
                            line1.push(300000000);
                            line2.push(140000000);
                            put1.push(820000000);
                            put2.push(1210000000);
                        }else if(poolServerId == "9"){
                            line1.push(50000000);
                            line2.push(25000000);
                            put1.push(100000000);
                            put2.push(200000000);
                        }else if(poolServerId == "10"){
                            line1.push(10000000);
                            line2.push(8000000);
                            put1.push(12000000);
                            put2.push(15000000);
                        }else if(poolServerId == "11"){
                            line1.push(80000000);
                            line2.push(50000000);
                            put1.push(100000000);
                            put2.push(200000000);
                        }else if(poolServerId == "12"){
                            line1.push(180000000);
                            line2.push(110000000);
                            put1.push(790000000);
                            put2.push(2520000000);
                        }else if(poolServerId == "155"){
                            line1.push(50000000);
                            line2.push(20000000);
                            put1.push(200000000);
                            put2.push(500000000);
                        }else if(poolServerId == "123"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "124"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "125"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "126"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "127"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "128"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "129"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "130"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "131"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "132"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "133"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "136"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "104"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "105"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "108"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "111"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "156"){
                            line1.push(1800000);
                            line2.push(2000000);
                            put1.push(2200000);
                            put2.push(2400000);
                        }else if(poolServerId == "157"){
                            line1.push(18000000);
                            line2.push(20000000);
                            put1.push(22000000);
                            put2.push(24000000);
                        }else if(poolServerId == "158"){
                            line1.push(180000000);
                            line2.push(200000000);
                            put1.push(220000000);
                            put2.push(240000000);
                        }else if(poolServerId == "95"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "96"){
                            line1.push(1640000);
                            line2.push(1820000);
                            put1.push(2200000);
                            put2.push(2400000);
                        }else if(poolServerId == "99"){
                            line1.push(16400000);
                            line2.push(19200000);
                            put1.push(23500000);
                            put2.push(25000000);
                        }else if(poolServerId == "102"){
                            line1.push(164000000);
                            line2.push(192000000);
                            put1.push(235000000);
                            put2.push(280000000);
                        }else if(poolServerId == "86"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "87"){
                            line1.push(1640000);
                            line2.push(1820000);
                            put1.push(2200000);
                            put2.push(2600000);
                        }else if(poolServerId == "90"){
                            line1.push(16400000);
                            line2.push(18200000);
                            put1.push(22000000);
                            put2.push(24000000);
                        }else if(poolServerId == "93"){
                            line1.push(164000000);
                            line2.push(182000000);
                            put1.push(220000000);
                            put2.push(240000000);
                        }else if(poolServerId == "160"){
                            line1.push(1640000);
                            line2.push(1820000);
                            put1.push(2200000);
                            put2.push(2600000);
                        }else if(poolServerId == "161"){
                            line1.push(16400000);
                            line2.push(18200000);
                            put1.push(22000000);
                            put2.push(24000000);
                        }else if(poolServerId == "162"){
                            line1.push(164000000);
                            line2.push(182000000);
                            put1.push(220000000);
                            put2.push(240000000);
                        }else if(poolServerId == "184"){
                            line1.push(164000000);
                            line2.push(182000000);
                            put1.push(220000000);
                            put2.push(240000000);
                        }else if(poolServerId == "166"){
                            line1.push(1640000);
                            line2.push(1820000);
                            put1.push(2200000);
                            put2.push(2600000);
                        }else if(poolServerId == "167"){
                            line1.push(16400000);
                            line2.push(18200000);
                            put1.push(22000000);
                            put2.push(24000000);
                        }else if(poolServerId == "168"){
                            line1.push(164000000);
                            line2.push(182000000);
                            put1.push(220000000);
                            put2.push(240000000);
                        }else if(poolServerId == "181"){
                            line1.push(164000000);
                            line2.push(182000000);
                            put1.push(220000000);
                            put2.push(240000000);
                        }else if(poolServerId == "171"){
                            line1.push(464000000);
                            line2.push(482000000);
                            put1.push(520000000);
                            put2.push(540000000);
                        }else if(poolServerId == "174"){
                            line1.push(480000000);
                            line2.push(500000000);
                            put1.push(520000000);
                            put2.push(540000000);
                        }else if(poolServerId == "177"){
                            line1.push(464000000);
                            line2.push(492000000);
                            put1.push(525000000);
                            put2.push(560000000);
                        }else if(poolServerId == "179"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "189"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "190"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "191"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "192"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "197"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "198"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "199"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "200"){
                            line1.push(balanceLine);
                        }
                    }
                }
                if(poolServerId == "150"){
                    picture1(list,line1,listDate,"宾果捕鱼百炮","top2");
                    $("#topInput2 input").attr("disabled",true);
                    $("#topPool2").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool2").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,2);
                }else if(poolServerId == "151"){
                    picture1(list,line1,listDate,"宾果捕鱼千炮","top3");
                    $("#topInput3 input").attr("disabled",true);
                    $("#topPool3").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool3").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,3);
                }else if(poolServerId == "152"){
                    picture1(list,line1,listDate,"宾果捕鱼万炮","top4");
                    $("#topInput4 input").attr("disabled",true);
                    $("#topPool4").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool4").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,4);
                }else if(poolServerId == "153"){
                    picture1(list,line1,listDate,"宾果捕鱼10万炮","top411");
                    $("#topInput411 input").attr("disabled",true);
                    $("#topPool411").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool411").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,411);
                }else if(poolServerId == "154"){
                    picture1(list,line1,listDate,"宾果捕鱼30万炮","top422");
                    $("#topInput422 input").attr("disabled",true);
                    $("#topPool422").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool422").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,422);
                }else if(poolServerId == "36"){
                    picture(list,line1,line2,put1,put2,listDate,"李逵劈鱼百炮","top6");
                    $("#topInput6 input").attr("disabled",true);
                    $("#topPool6").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool6").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,6);
                }else if(poolServerId == "37"){
                    picture(list,line1,line2,put1,put2,listDate,"李逵劈鱼千炮","top7");
                    $("#topInput7 input").attr("disabled",true);
                    $("#topPool7").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool7").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,7);
                }else if(poolServerId == "38"){
                    picture(list,line1,line2,put1,put2,listDate,"李逵劈鱼万炮","top8");
                    $("#topInput8 input").attr("disabled",true);
                    $("#topPool8").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool8").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,8);
                }else if(poolServerId == "39"){
                    picture(list,line1,line2,put1,put2,listDate,"李逵劈鱼10万炮","top811");
                    $("#topInput811 input").attr("disabled",true);
                    $("#topPool811").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool811").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,811);
                }else if(poolServerId == "40"){
                    picture(list,line1,line2,put1,put2,listDate,"李逵劈鱼30万炮","top822");
                    $("#topInput822 input").attr("disabled",true);
                    $("#topPool822").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool822").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,822);
                }else if(poolServerId == "22"){
                    picture(list,line1,line2,put1,put2,listDate,"水果机初级","top10");
                    $("#topInput10 input").attr("disabled",true);
                    $("#topPool10").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool10").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,10);
                }else if(poolServerId == "23"){
                    picture(list,line1,line2,put1,put2,listDate,"水果机精英","top11");
                    $("#topInput11 input").attr("disabled",true);
                    $("#topPool11").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool11").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,11);
                }else if(poolServerId == "24"){
                    picture(list,line1,line2,put1,put2,listDate,"水果机专家","top12");
                    $("#topInput12 input").attr("disabled",true);
                    $("#topPool12").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool12").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,12);
                }else if(poolServerId == "26"){
                    picture(list,line1,line2,put1,put2,listDate,"奔驰宝马高级","top16");
                    $("#topInput16 input").attr("disabled",true);
                    $("#topPool16").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool16").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,16);
                }else if(poolServerId == "27"){
                    picture(list,line1,line2,put1,put2,listDate,"百家乐","top20");
                    $("#topInput20 input").attr("disabled",true);
                    $("#topPool20").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool20").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,20);
                }else if(poolServerId == "25"){
                    picture1(list,line1,listDate,"飞禽走兽","top24");
                    $("#topInput24 input").attr("disabled",true);
                    $("#topPool24").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool24").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,24);
                }else if(poolServerId == "60"){
                    picture1(list,line1,listDate,"连环夺宝初级","top26");
                    $("#topInput26 input").attr("disabled",true);
                    $("#topPool26").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool26").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,26);
                }else if(poolServerId == "61"){
                    picture1(list,line1,listDate,"连环夺宝精英","top27");
                    $("#topInput27 input").attr("disabled",true);
                    $("#topPool27").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool27").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,27);
                }else if(poolServerId == "62"){
                    picture1(list,line1,listDate,"连环夺宝专家","top28");
                    $("#topInput28 input").attr("disabled",true);
                    $("#topPool28").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool28").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,28);
                }else if(poolServerId == "14"){
                    picture1(list,line1,listDate,"水浒传初级场","top30");
                    $("#topInput30 input").attr("disabled",true);
                    $("#topPool30").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool30").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,30);
                }else if(poolServerId == "15"){
                    picture1(list,line1,listDate,"水浒传精英场","top31");
                    $("#topInput31 input").attr("disabled",true);
                    $("#topPool31").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool31").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,31);
                }else if(poolServerId == "16"){
                    picture1(list,line1,listDate,"水浒传专家场","top32");
                    $("#topInput32 input").attr("disabled",true);
                    $("#topPool32").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool32").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,32);
                }
                // else if(poolServerId == "179"){
                //     picture1(list,line1,listDate,"水浒传至尊场","top33");
                //     $("#topInput33 input").attr("disabled",true);
                //     $("#topPool33").val("库存值: "+ result[result.length-1].poolNum);
                //     $("#taxPool33").val("抽水比例: 100(万分比)");
                //     queryTotalPoolEvery(poolServerId,33);
                // }
                else if(poolServerId == "2"){
                    picture1(list,line1,listDate,"水果拼盘初级","top36");
                    $("#topInput36 input").attr("disabled",true);
                    $("#topPool36").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool36").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,36);
                }else if(poolServerId == "3"){
                    picture1(list,line1,listDate,"水果拼盘精英","top37");
                    $("#topInput37 input").attr("disabled",true);
                    $("#topPool37").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool37").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,37);
                }else if(poolServerId == "4"){
                    picture1(list,line1,listDate,"水果拼盘专家","top38");
                    $("#topInput38 input").attr("disabled",true);
                    $("#topPool38").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool38").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,38);
                }else if(poolServerId == "6"){
                    picture(list,line1,line2,put1,put2,listDate,"多福多财初级","top40");
                    $("#topInput40 input").attr("disabled",true);
                    $("#topPool40").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool40").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,40);
                }else if(poolServerId == "7"){
                    picture(list,line1,line2,put1,put2,listDate,"多福多财精英","top41");
                    $("#topInput41 input").attr("disabled",true);
                    $("#topPool41").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool41").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,41);
                }else if(poolServerId == "8"){
                    picture(list,line1,line2,put1,put2,listDate,"多福多财专家","top42");
                    $("#topInput42 input").attr("disabled",true);
                    $("#topPool42").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool42").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,42);
                }else if(poolServerId == "10"){
                    picture(list,line1,line2,put1,put2,listDate,"大四喜初级","top44");
                    $("#topInput44 input").attr("disabled",true);
                    $("#topPool44").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool44").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,44);
                }else if(poolServerId == "11"){
                    picture(list,line1,line2,put1,put2,listDate,"大四喜精英","top45");
                    $("#topInput45 input").attr("disabled",true);
                    $("#topPool45").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool45").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,45);
                }else if(poolServerId == "12"){
                    picture(list,line1,line2,put1,put2,listDate,"大四喜专家","top46");
                    $("#topInput46 input").attr("disabled",true);
                    $("#topPool46").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool46").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,46);
                }else if(poolServerId == "155"){
                    picture(list,line1,line2,put1,put2,listDate,"百人牛牛","top47");
                    $("#topInput47 input").attr("disabled",true);
                    $("#topPool47").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool47").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,47);
                }else if(poolServerId == "128"){
                    picture1(list,line1,listDate,"21点初级场","top53");
                    $("#topInput53 input").attr("disabled",true);
                    $("#topPool53").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool53").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,53);
                }else if(poolServerId == "129"){
                    picture1(list,line1,listDate,"21点精英场","top54");
                    $("#topInput54 input").attr("disabled",true);
                    $("#topPool54").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool54").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,54);
                }else if(poolServerId == "130"){
                    picture1(list,line1,listDate,"21点专家场","top55");
                    $("#topInput55 input").attr("disabled",true);
                    $("#topPool55").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool55").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,55);
                }else if(poolServerId == "132"){
                    picture1(list,line1,listDate,"四人牛牛初级场","top57");
                    $("#topInput57 input").attr("disabled",true);
                    $("#topPool57").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool57").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,57);
                }else if(poolServerId == "133"){
                    picture1(list,line1,listDate,"四人牛牛精英场","top58");
                    $("#topInput58 input").attr("disabled",true);
                    $("#topPool58").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool58").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,58);
                }else if(poolServerId == "136"){
                    picture1(list,line1,listDate,"四人牛牛专家场","top59");
                    $("#topInput59 input").attr("disabled",true);
                    $("#topPool59").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool59").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,59);
                }else if(poolServerId == "105"){
                    picture1(list,line1,listDate,"发财熊猫初级场","top61");
                    $("#topInput61 input").attr("disabled",true);
                    $("#topPool61").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool61").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,61);
                }else if(poolServerId == "108"){
                    picture1(list,line1,listDate,"发财熊猫精英场","top62");
                    $("#topInput62 input").attr("disabled",true);
                    $("#topPool62").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool62").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,62);
                }else if(poolServerId == "111"){
                    picture1(list,line1,listDate,"发财熊猫专家场","top63");
                    $("#topInput63 input").attr("disabled",true);
                    $("#topPool63").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool63").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,63);
                }else if(poolServerId == "96"){
                    picture(list,line1,line2,put1,put2,listDate,"龙盘虎踞初级场","top65");
                    $("#topInput65 input").attr("disabled",true);
                    $("#topPool65").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool65").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,65);
                }else if(poolServerId == "99"){
                    picture(list,line1,line2,put1,put2,listDate,"龙盘虎踞精英场","top66");
                    $("#topInput66 input").attr("disabled",true);
                    $("#topPool66").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool66").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,66);
                }else if(poolServerId == "102"){
                    picture(list,line1,line2,put1,put2,listDate,"龙盘虎踞专家场","top67");
                    $("#topInput67 input").attr("disabled",true);
                    $("#topPool67").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool67").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,67);
                }
                // else if(poolServerId == "177"){
                //     picture(list,line1,line2,put1,put2,listDate,"龙盘虎踞至尊场","top68");
                //     $("#topInput68 input").attr("disabled",true);
                //     $("#topPool68").val("库存值: "+ result[result.length-1].poolNum);
                //     $("#taxPool68").val("抽水比例: 100(万分比)");
                //     queryTotalPoolEvery(poolServerId,68);
                // }
                else if(poolServerId == "156"){
                    picture(list,line1,line2,put1,put2,listDate,"九线拉霸初级场","top71");
                    $("#topInput71 input").attr("disabled",true);
                    $("#topPool71").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool71").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,71);
                }else if(poolServerId == "157"){
                    picture(list,line1,line2,put1,put2,listDate,"九线拉霸精英场","top72");
                    $("#topInput72 input").attr("disabled",true);
                    $("#topPool72").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool72").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,72);
                }else if(poolServerId == "158"){
                    picture(list,line1,line2,put1,put2,listDate,"九线拉霸专家场","top73");
                    $("#topInput73 input").attr("disabled",true);
                    $("#topPool73").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool73").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,73);
                }else if(poolServerId == "174"){
                    picture(list,line1,line2,put1,put2,listDate,"九线拉霸至尊场","top734");
                    $("#topInput734 input").attr("disabled",true);
                    $("#topPool734").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool734").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,734);
                }else if(poolServerId == "87"){
                    picture(list,line1,line2,put1,put2,listDate,"财神水果机初级场","top75");
                    $("#topInput75 input").attr("disabled",true);
                    $("#topPool75").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool75").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,75);
                }else if(poolServerId == "90"){
                    picture(list,line1,line2,put1,put2,listDate,"财神水果机精英场","top76");
                    $("#topInput76 input").attr("disabled",true);
                    $("#topPool76").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool76").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,76);
                }else if(poolServerId == "93"){
                    picture(list,line1,line2,put1,put2,listDate,"财神水果机专家场","top77");
                    $("#topInput77 input").attr("disabled",true);
                    $("#topPool77").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool77").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,77);
                }
                // else if(poolServerId == "171"){
                //     picture(list,line1,line2,put1,put2,listDate,"财神水果机至尊场","top78");
                //     $("#topInput78 input").attr("disabled",true);
                //     $("#topPool78").val("库存值: "+ result[result.length-1].poolNum);
                //     $("#taxPool78").val("抽水比例: 100(万分比)");
                //     queryTotalPoolEvery(poolServerId,78);
                // }
                else if(poolServerId == "160"){
                    picture(list,line1,line2,put1,put2,listDate,"刺激战场初级场","top79");
                    $("#topInput79 input").attr("disabled",true);
                    $("#topPool79").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool79").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,79);
                }else if(poolServerId == "161"){
                    picture(list,line1,line2,put1,put2,listDate,"刺激战场精英场","top80");
                    $("#topInput80 input").attr("disabled",true);
                    $("#topPool80").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool80").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,80);
                }else if(poolServerId == "162"){
                    picture(list,line1,line2,put1,put2,listDate,"刺激战场专家场","top81");
                    $("#topInput81 input").attr("disabled",true);
                    $("#topPool81").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool81").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,81);
                }
                // else if(poolServerId == "184"){
                //     picture(list,line1,line2,put1,put2,listDate,"刺激战场至尊场","top814");
                //     $("#topInput814 input").attr("disabled",true);
                //     $("#topPool814").val("库存值: "+ result[result.length-1].poolNum);
                //     $("#taxPool814").val("抽水比例: 100(万分比)");
                //     queryTotalPoolEvery(poolServerId,814);
                // }
                else if(poolServerId == "166"){
                    picture(list,line1,line2,put1,put2,listDate,"英雄联盟初级场","top82");
                    $("#topInput82 input").attr("disabled",true);
                    $("#topPool82").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool82").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,82);
                }else if(poolServerId == "167"){
                    picture(list,line1,line2,put1,put2,listDate,"英雄联盟精英场","top83");
                    $("#topInput83 input").attr("disabled",true);
                    $("#topPool83").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool83").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,83);
                }else if(poolServerId == "168"){
                    picture(list,line1,line2,put1,put2,listDate,"英雄联盟专家场","top84");
                    $("#topInput84 input").attr("disabled",true);
                    $("#topPool84").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool84").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,84);
                }
                // else if(poolServerId == "181"){
                //     picture(list,line1,line2,put1,put2,listDate,"英雄联盟至尊场","top844");
                //     $("#topInput844 input").attr("disabled",true);
                //     $("#topPool844").val("库存值: "+ result[result.length-1].poolNum);
                //     $("#taxPool844").val("抽水比例: 100(万分比)");
                //     queryTotalPoolEvery(poolServerId,844);
                // }
                else if(poolServerId == "189"){
                    picture1(list,line1,listDate,"水果777初级场","top30");
                    $("#topInput30 input").attr("disabled",true);
                    $("#topPool30").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool30").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,30);
                }else if(poolServerId == "190"){
                    picture1(list,line1,listDate,"水果777精英场","top31");
                    $("#topInput31 input").attr("disabled",true);
                    $("#topPool31").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool31").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,31);
                }else if(poolServerId == "191"){
                    picture1(list,line1,listDate,"水果777专家场","top32");
                    $("#topInput32 input").attr("disabled",true);
                    $("#topPool32").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool32").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,32);
                }else if(poolServerId == "192"){
                    picture1(list,line1,listDate,"水果777至尊场","top33");
                    $("#topInput33 input").attr("disabled",true);
                    $("#topPool33").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool33").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,33);
                }else if(poolServerId == "197"){
                    picture1(list,line1,listDate,"玛丽水果机初级场","top85");
                    $("#topInput85 input").attr("disabled",true);
                    $("#topPool85").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool85").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,85);
                }else if(poolServerId == "198"){
                    picture1(list,line1,listDate,"玛丽水果机精英场","top86");
                    $("#topInput86 input").attr("disabled",true);
                    $("#topPool86").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool86").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,86);
                }else if(poolServerId == "199"){
                    picture1(list,line1,listDate,"玛丽水果机专家场","top87");
                    $("#topInput87 input").attr("disabled",true);
                    $("#topPool87").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool87").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,87);
                }else if(poolServerId == "200"){
                    picture1(list,line1,listDate,"玛丽水果机至尊场","top88");
                    $("#topInput88 input").attr("disabled",true);
                    $("#topPool88").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool88").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,88);
                }
            }
        });
    }

    function crline1ePictrueModel(poolServerId) {
        $.ajax({
            type : "POST",  //提交方式
            url : ctx+"/backstage/lake/lakeFile",//路径
            data : {poolServerId:poolServerId},//數据，这里使用的是Json格式进行传输
            success : function(result) {//返回數据根據结果进行相应的处理
                var balanceLine = 0;
                for(var i=0;i<result.length;i++){
                    if(Object.keys(result[i]).length < 3){
                        balanceLine = result[0].balanceLine;
                    }
                }
                var list = [];
                var line1 = [];
                var line2 = [];
                var line3 = [];
                var put1 = [];
                var put2 = [];
                var put3 = [];
                var listDate = [];

                for(var i=0;i<result.length;i++){
                    if(Object.keys(result[i]).length > 1){
                        list.push(result[i].poolNum);
                        listDate.push(result[i].DateRecord);
                        if(poolServerId == "150"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "151"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "152"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "153"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "154"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "35"){
                            line1.push(15000000);
                            line2.push(10000000);
                            put1.push(25000000);
                            put2.push(50000000);
                        }else if(poolServerId == "36"){
                            line1.push(2000000);
                            line2.push(1000000);
                            put1.push(5000000);
                            put2.push(20000000);
                        }else if(poolServerId == "37"){
                            line1.push(8000000);
                            line2.push(5000000);
                            put1.push(15000000);
                            put2.push(30000000);
                        }else if(poolServerId == "38"){
                            line1.push(15000000);
                            line2.push(10000000);
                            put1.push(25000000);
                            put2.push(50000000);
                        }else if(poolServerId == "39"){
                            line1.push(80000000);
                            line2.push(50000000);
                            put1.push(120000000);
                            put2.push(300000000);
                        }else if(poolServerId == "40"){
                            line1.push(100000000);
                            line2.push(80000000);
                            put1.push(200000000);
                            put2.push(500000000);
                        }else if(poolServerId == "21"){
                            line1.push(25000000);
                            line2.push(10000000);
                            put1.push(50000000);
                            put2.push(100000000);
                        }else if(poolServerId == "22"){
                            line1.push(5000000);
                            line2.push(1000000);
                            put1.push(8000000);
                            put2.push(20000000);
                        }else if(poolServerId == "23"){
                            line1.push(8000000);
                            line2.push(5000000);
                            put1.push(10000000);
                            put2.push(30000000);
                        }else if(poolServerId == "24"){
                            line1.push(25000000);
                            line2.push(10000000);
                            put1.push(50000000);
                            put2.push(100000000);
                        }else if(poolServerId == "26"){
                            line1.push(50000000);
                            line2.push(20000000);
                            put1.push(200000000);
                            put2.push(500000000);
                        }else if(poolServerId == "27"){
                            line1.push(50000000);
                            line2.push(20000000);
                            put1.push(200000000);
                            put2.push(500000000);
                        }else if(poolServerId == "25"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "60"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "61"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "62"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "13"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "14"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "15"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "16"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "41"){
                            line1.push(100000);
                            line2.push(0);
                            put1.push(10000000);
                            put2.push(0);
                        }else if(poolServerId == "1"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "2"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "3"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "4"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "5"){
                            line1.push(50000000);
                            line2.push(25000000);
                            put1.push(100000000);
                            put2.push(200000000);
                        }else if(poolServerId == "6"){
                            line1.push(10000000);
                            line2.push(8000000);
                            put1.push(12000000);
                            put2.push(15000000);
                        }else if(poolServerId == "7"){
                            line1.push(80000000);
                            line2.push(50000000);
                            put1.push(100000000);
                            put2.push(200000000);
                        }else if(poolServerId == "8"){
                            line1.push(300000000);
                            line2.push(140000000);
                            put1.push(820000000);
                            put2.push(1210000000);
                        }else if(poolServerId == "9"){
                            line1.push(50000000);
                            line2.push(25000000);
                            put1.push(100000000);
                            put2.push(200000000);
                        }else if(poolServerId == "10"){
                            line1.push(10000000);
                            line2.push(8000000);
                            put1.push(12000000);
                            put2.push(15000000);
                        }else if(poolServerId == "11"){
                            line1.push(80000000);
                            line2.push(50000000);
                            put1.push(100000000);
                            put2.push(200000000);
                        }else if(poolServerId == "12"){
                            line1.push(180000000);
                            line2.push(110000000);
                            put1.push(790000000);
                            put2.push(2520000000);
                        }else if(poolServerId == "155"){
                            line1.push(50000000);
                            line2.push(20000000);
                            put1.push(200000000);
                            put2.push(500000000);
                        }else if(poolServerId == "123"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "124"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "125"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "126"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "127"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "128"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "129"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "130"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "131"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "132"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "133"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "136"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "104"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "105"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "108"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "111"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "156"){
                            line1.push(1800000);
                            line2.push(2000000);
                            put1.push(2200000);
                            put2.push(2400000);
                        }else if(poolServerId == "157"){
                            line1.push(18000000);
                            line2.push(20000000);
                            put1.push(22000000);
                            put2.push(24000000);
                        }else if(poolServerId == "158"){
                            line1.push(180000000);
                            line2.push(200000000);
                            put1.push(220000000);
                            put2.push(240000000);
                        }else if(poolServerId == "95"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "96"){
                            line1.push(1640000);
                            line2.push(1820000);
                            put1.push(2200000);
                            put2.push(2400000);
                        }else if(poolServerId == "99"){
                            line1.push(16400000);
                            line2.push(19200000);
                            put1.push(23500000);
                            put2.push(25000000);
                        }else if(poolServerId == "102"){
                            line1.push(164000000);
                            line2.push(192000000);
                            put1.push(235000000);
                            put2.push(280000000);
                        }else if(poolServerId == "86"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "87"){
                            line1.push(1640000);
                            line2.push(1820000);
                            put1.push(2200000);
                            put2.push(2600000);
                        }else if(poolServerId == "90"){
                            line1.push(16400000);
                            line2.push(18200000);
                            put1.push(22000000);
                            put2.push(24000000);
                        }else if(poolServerId == "93"){
                            line1.push(164000000);
                            line2.push(182000000);
                            put1.push(220000000);
                            put2.push(240000000);
                        }else if(poolServerId == "160"){
                            line1.push(1640000);
                            line2.push(1820000);
                            put1.push(2200000);
                            put2.push(2600000);
                        }else if(poolServerId == "161"){
                            line1.push(16400000);
                            line2.push(18200000);
                            put1.push(22000000);
                            put2.push(24000000);
                        }else if(poolServerId == "162"){
                            line1.push(164000000);
                            line2.push(182000000);
                            put1.push(220000000);
                            put2.push(240000000);
                        }else if(poolServerId == "184"){
                            line1.push(164000000);
                            line2.push(182000000);
                            put1.push(220000000);
                            put2.push(240000000);
                        }else if(poolServerId == "166"){
                            line1.push(1640000);
                            line2.push(1820000);
                            put1.push(2200000);
                            put2.push(2600000);
                        }else if(poolServerId == "167"){
                            line1.push(16400000);
                            line2.push(18200000);
                            put1.push(22000000);
                            put2.push(24000000);
                        }else if(poolServerId == "168"){
                            line1.push(164000000);
                            line2.push(182000000);
                            put1.push(220000000);
                            put2.push(240000000);
                        }else if(poolServerId == "181"){
                            line1.push(164000000);
                            line2.push(182000000);
                            put1.push(220000000);
                            put2.push(240000000);
                        }else if(poolServerId == "171"){
                            line1.push(464000000);
                            line2.push(482000000);
                            put1.push(520000000);
                            put2.push(540000000);
                        }else if(poolServerId == "174"){
                            line1.push(480000000);
                            line2.push(500000000);
                            put1.push(520000000);
                            put2.push(540000000);
                        }else if(poolServerId == "177"){
                            line1.push(464000000);
                            line2.push(492000000);
                            put1.push(525000000);
                            put2.push(560000000);
                        }else if(poolServerId == "179"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "189"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "190"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "191"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "192"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "197"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "198"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "199"){
                            line1.push(balanceLine);
                        }else if(poolServerId == "200"){
                            line1.push(balanceLine);
                        }
                    }
                }
                if(poolServerId == "150"){
                    picture1(list,line1,listDate,"宾果捕鱼百炮","modelDate");
                    $("#topInput2 input").attr("disabled",true);
                    $("#topPool2").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool2").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,2);
                }else if(poolServerId == "151"){
                    picture1(list,line1,listDate,"宾果捕鱼千炮","modelDate");
                    $("#topInput3 input").attr("disabled",true);
                    $("#topPool3").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool3").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,3);
                }else if(poolServerId == "152"){
                    picture1(list,line1,listDate,"宾果捕鱼万炮","modelDate");
                    $("#topInput4 input").attr("disabled",true);
                    $("#topPool4").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool4").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,4);
                }else if(poolServerId == "153"){
                    picture1(list,line1,listDate,"宾果捕鱼10万炮","modelDate");
                    $("#topInput411 input").attr("disabled",true);
                    $("#topPool411").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool411").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,411);
                }else if(poolServerId == "154"){
                    picture1(list,line1,listDate,"宾果捕鱼30万炮","modelDate");
                    $("#topInput422 input").attr("disabled",true);
                    $("#topPool422").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool422").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,422);
                }else if(poolServerId == "36"){
                    picture(list,line1,line2,put1,put2,listDate,"李逵劈鱼百炮","modelDate");
                    $("#topInput6 input").attr("disabled",true);
                    $("#topPool6").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool6").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,6);
                }else if(poolServerId == "37"){
                    picture(list,line1,line2,put1,put2,listDate,"李逵劈鱼千炮","modelDate");
                    $("#topInput7 input").attr("disabled",true);
                    $("#topPool7").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool7").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,7);
                }else if(poolServerId == "38"){
                    picture(list,line1,line2,put1,put2,listDate,"李逵劈鱼万炮","modelDate");
                    $("#topInput8 input").attr("disabled",true);
                    $("#topPool8").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool8").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,8);
                }else if(poolServerId == "39"){
                    picture(list,line1,line2,put1,put2,listDate,"李逵劈鱼10万炮","modelDate");
                    $("#topInput811 input").attr("disabled",true);
                    $("#topPool811").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool811").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,811);
                }else if(poolServerId == "40"){
                    picture(list,line1,line2,put1,put2,listDate,"李逵劈鱼30万炮","modelDate");
                    $("#topInput822 input").attr("disabled",true);
                    $("#topPool822").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool822").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,822);
                }else if(poolServerId == "22"){
                    picture(list,line1,line2,put1,put2,listDate,"水果机初级","modelDate");
                    $("#topInput10 input").attr("disabled",true);
                    $("#topPool10").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool10").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,10);
                }else if(poolServerId == "23"){
                    picture(list,line1,line2,put1,put2,listDate,"水果机精英","modelDate");
                    $("#topInput11 input").attr("disabled",true);
                    $("#topPool11").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool11").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,11);
                }else if(poolServerId == "24"){
                    picture(list,line1,line2,put1,put2,listDate,"水果机专家","modelDate");
                    $("#topInput12 input").attr("disabled",true);
                    $("#topPool12").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool12").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,12);
                }else if(poolServerId == "26"){
                    picture(list,line1,line2,put1,put2,listDate,"奔驰宝马","modelDate");
                    $("#topInput16 input").attr("disabled",true);
                    $("#topPool16").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool16").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,16);
                }else if(poolServerId == "27"){
                    picture(list,line1,line2,put1,put2,listDate,"百家乐","modelDate");
                    $("#topInput20 input").attr("disabled",true);
                    $("#topPool20").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool20").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,20);
                }else if(poolServerId == "25"){
                    picture1(list,line1,listDate,"飞禽走兽","modelDate");
                    $("#topInput24 input").attr("disabled",true);
                    $("#topPool24").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool24").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,24);
                }
                else if(poolServerId == "60"){
                    picture1(list,line1,listDate,"连环夺宝初级","modelDate");
                    $("#topInput26 input").attr("disabled",true);
                    $("#topPool26").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool26").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,26);
                }else if(poolServerId == "61"){
                    picture1(list,line1,listDate,"连环夺宝精英","modelDate");
                    $("#topInput27 input").attr("disabled",true);
                    $("#topPool27").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool27").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,27);
                }else if(poolServerId == "62"){
                    picture1(list,line1,listDate,"连环夺宝专家","modelDate");
                    $("#topInput28 input").attr("disabled",true);
                    $("#topPool28").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool28").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,28);
                }else if(poolServerId == "14"){
                    picture1(list,line1,listDate,"水浒传初级场","modelDate");
                    $("#topInput30 input").attr("disabled",true);
                    $("#topPool30").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool30").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,30);
                }else if(poolServerId == "15"){
                    picture1(list,line1,listDate,"水浒传精英场","modelDate");
                    $("#topInput31 input").attr("disabled",true);
                    $("#topPool31").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool31").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,31);
                }else if(poolServerId == "16"){
                    picture1(list,line1,listDate,"水浒传专家场","modelDate");
                    $("#topInput32 input").attr("disabled",true);
                    $("#topPool32").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool32").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,32);
                }
                // else if(poolServerId == "179"){
                //     picture1(list,line1,listDate,"水浒传至尊场","modelDate");
                //     $("#topInput33 input").attr("disabled",true);
                //     $("#topPool33").val("库存值: "+ result[result.length-1].poolNum);
                //     $("#taxPool33").val("抽水比例: 100(万分比)");
                //     queryTotalPoolEvery(poolServerId,33);
                // }
                else if(poolServerId == "2"){
                    picture1(list,line1,listDate,"水果拼盘初级","modelDate");
                    $("#topInput36 input").attr("disabled",true);
                    $("#topPool36").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool36").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,36);
                }else if(poolServerId == "3"){
                    picture1(list,line1,listDate,"水果拼盘精英","modelDate");
                    $("#topInput37 input").attr("disabled",true);
                    $("#topPool37").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool37").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,37);
                }else if(poolServerId == "4"){
                    picture1(list,line1,listDate,"水果拼盘专家","modelDate");
                    $("#topInput38 input").attr("disabled",true);
                    $("#topPool38").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool38").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,38);
                }else if(poolServerId == "6"){
                    picture(list,line1,line2,put1,put2,listDate,"多福多财初级","modelDate");
                    $("#topInput40 input").attr("disabled",true);
                    $("#topPool40").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool40").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,40);
                }else if(poolServerId == "7"){
                    picture(list,line1,line2,put1,put2,listDate,"多福多财精英","modelDate");
                    $("#topInput41 input").attr("disabled",true);
                    $("#topPool41").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool41").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,41);
                }else if(poolServerId == "8"){
                    picture(list,line1,line2,put1,put2,listDate,"多福多财专家","modelDate");
                    $("#topInput42 input").attr("disabled",true);
                    $("#topPool42").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool42").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,42);
                }else if(poolServerId == "10"){
                    picture(list,line1,line2,put1,put2,listDate,"大四喜初级","modelDate");
                    $("#topInput44 input").attr("disabled",true);
                    $("#topPool44").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool44").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,44);
                }else if(poolServerId == "11"){
                    picture(list,line1,line2,put1,put2,listDate,"大四喜精英","modelDate");
                    $("#topInput45 input").attr("disabled",true);
                    $("#topPool45").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool45").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,45);
                }else if(poolServerId == "12"){
                    picture(list,line1,line2,put1,put2,listDate,"大四喜专家","modelDate");
                    $("#topInput46 input").attr("disabled",true);
                    $("#topPool46").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool46").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,46);
                }else if(poolServerId == "155"){
                    picture(list,line1,line2,put1,put2,listDate,"百人牛牛","modelDate");
                    $("#topInput47 input").attr("disabled",true);
                    $("#topPool47").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool47").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,47);
                }else if(poolServerId == "128"){
                    picture1(list,line1,listDate,"21点初级场","modelDate");
                    $("#topInput53 input").attr("disabled",true);
                    $("#topPool53").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool53").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,53);
                }else if(poolServerId == "129"){
                    picture1(list,line1,listDate,"21点精英场","modelDate");
                    $("#topInput54 input").attr("disabled",true);
                    $("#topPool54").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool54").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,54);
                }else if(poolServerId == "130"){
                    picture1(list,line1,listDate,"21点专家场","modelDate");
                    $("#topInput55 input").attr("disabled",true);
                    $("#topPool55").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool55").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,55);
                }else if(poolServerId == "132"){
                    picture1(list,line1,listDate,"四人牛牛初级场","modelDate");
                    $("#topInput57 input").attr("disabled",true);
                    $("#topPool57").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool57").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,57);
                }else if(poolServerId == "133"){
                    picture1(list,line1,listDate,"四人牛牛精英场","modelDate");
                    $("#topInput58 input").attr("disabled",true);
                    $("#topPool58").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool58").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,58);
                }else if(poolServerId == "136"){
                    picture1(list,line1,listDate,"四人牛牛专家场","modelDate");
                    $("#topInput59 input").attr("disabled",true);
                    $("#topPool59").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool59").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,59);
                }else if(poolServerId == "105"){
                    picture1(list,line1,listDate,"发财熊猫初级场","modelDate");
                    $("#topInput61 input").attr("disabled",true);
                    $("#topPool61").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool61").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,61);
                }else if(poolServerId == "108"){
                    picture1(list,line1,listDate,"发财熊猫精英场","modelDate");
                    $("#topInput62 input").attr("disabled",true);
                    $("#topPool62").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool62").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,62);
                }else if(poolServerId == "111"){
                    picture1(list,line1,listDate,"发财熊猫专家场","modelDate");
                    $("#topInput63 input").attr("disabled",true);
                    $("#topPool63").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool63").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,63);
                }else if(poolServerId == "96"){
                    picture(list,line1,line2,put1,put2,listDate,"龙盘虎踞初级场","modelDate");
                    $("#topInput65 input").attr("disabled",true);
                    $("#topPool65").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool65").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,65);
                }else if(poolServerId == "99"){
                    picture(list,line1,line2,put1,put2,listDate,"龙盘虎踞精英场","modelDate");
                    $("#topInput66 input").attr("disabled",true);
                    $("#topPool66").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool66").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,66);
                }else if(poolServerId == "102"){
                    picture(list,line1,line2,put1,put2,listDate,"龙盘虎踞专家场","modelDate");
                    $("#topInput67 input").attr("disabled",true);
                    $("#topPool67").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool67").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,67);
                }
                // else if(poolServerId == "177"){
                //     picture(list,line1,line2,put1,put2,listDate,"龙盘虎踞至尊场","modelDate");
                //     $("#topInput68 input").attr("disabled",true);
                //     $("#topPool68").val("库存值: "+ result[result.length-1].poolNum);
                //     $("#taxPool68").val("抽水比例: 100(万分比)");
                //     queryTotalPoolEvery(poolServerId,68);
                // }
                else if(poolServerId == "156"){
                    picture(list,line1,line2,put1,put2,listDate,"九线拉霸初级场","modelDate");
                    $("#topInput71 input").attr("disabled",true);
                    $("#topPool71").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool71").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,71);
                }else if(poolServerId == "157"){
                    picture(list,line1,line2,put1,put2,listDate,"九线拉霸精英场","modelDate");
                    $("#topInput72 input").attr("disabled",true);
                    $("#topPool72").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool72").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,72);
                }else if(poolServerId == "158"){
                    picture(list,line1,line2,put1,put2,listDate,"九线拉霸专家场","modelDate");
                    $("#topInput73 input").attr("disabled",true);
                    $("#topPool73").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool73").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,73);
                }else if(poolServerId == "174"){
                    picture(list,line1,line2,put1,put2,listDate,"九线拉霸至尊场","modelDate");
                    $("#topInput734 input").attr("disabled",true);
                    $("#topPool734").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool734").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,734);
                }else if(poolServerId == "87"){
                    picture(list,line1,line2,put1,put2,listDate,"财神水果机初级场","modelDate");
                    $("#topInput75 input").attr("disabled",true);
                    $("#topPool75").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool75").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,75);
                }else if(poolServerId == "90"){
                    picture(list,line1,line2,put1,put2,listDate,"财神水果机精英场","modelDate");
                    $("#topInput76 input").attr("disabled",true);
                    $("#topPool76").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool76").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,76);
                }else if(poolServerId == "93"){
                    picture(list,line1,line2,put1,put2,listDate,"财神水果机专家场","modelDate");
                    $("#topInput77 input").attr("disabled",true);
                    $("#topPool77").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool77").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,77);
                }
                // else if(poolServerId == "171"){
                //     picture(list,line1,line2,put1,put2,listDate,"财神水果机至尊场","modelDate");
                //     $("#topInput78 input").attr("disabled",true);
                //     $("#topPool78").val("库存值: "+ result[result.length-1].poolNum);
                //     $("#taxPool78").val("抽水比例: 100(万分比)");
                //     queryTotalPoolEvery(poolServerId,78);
                // }
                else if(poolServerId == "160"){
                    picture(list,line1,line2,put1,put2,listDate,"刺激战场初级场","modelDate");
                    $("#topInput79 input").attr("disabled",true);
                    $("#topPool79").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool79").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,79);
                }else if(poolServerId == "161"){
                    picture(list,line1,line2,put1,put2,listDate,"刺激战场精英场","modelDate");
                    $("#topInput80 input").attr("disabled",true);
                    $("#topPool80").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool80").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,80);
                }else if(poolServerId == "162"){
                    picture(list,line1,line2,put1,put2,listDate,"刺激战场专家场","modelDate");
                    $("#topInput81 input").attr("disabled",true);
                    $("#topPool81").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool81").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,81);
                }
                // else if(poolServerId == "184"){
                //     picture(list,line1,line2,put1,put2,listDate,"刺激战场至尊场","modelDate");
                //     $("#topInput814 input").attr("disabled",true);
                //     $("#topPool814").val("库存值: "+ result[result.length-1].poolNum);
                //     $("#taxPool814").val("抽水比例: 100(万分比)");
                //     queryTotalPoolEvery(poolServerId,814);
                // }
                else if(poolServerId == "166"){
                    picture(list,line1,line2,put1,put2,listDate,"英雄联盟初级场","modelDate");
                    $("#topInput82 input").attr("disabled",true);
                    $("#topPool82").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool82").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,82);
                }else if(poolServerId == "167"){
                    picture(list,line1,line2,put1,put2,listDate,"英雄联盟精英场","modelDate");
                    $("#topInput83 input").attr("disabled",true);
                    $("#topPool83").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool83").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,83);
                }else if(poolServerId == "168"){
                    picture(list,line1,line2,put1,put2,listDate,"英雄联盟专家场","modelDate");
                    $("#topInput84 input").attr("disabled",true);
                    $("#topPool84").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool84").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,84);
                }
                // else if(poolServerId == "181"){
                //     picture(list,line1,line2,put1,put2,listDate,"英雄联盟至尊场","modelDate");
                //     $("#topInput844 input").attr("disabled",true);
                //     $("#topPool844").val("库存值: "+ result[result.length-1].poolNum);
                //     $("#taxPool844").val("抽水比例: 100(万分比)");
                //     queryTotalPoolEvery(poolServerId,844);
                // }
                else if(poolServerId == "189"){
                    picture1(list,line1,listDate,"水果777初级场","modelDate");
                    $("#topInput30 input").attr("disabled",true);
                    $("#topPool30").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool30").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,30);
                }else if(poolServerId == "190"){
                    picture1(list,line1,listDate,"水果777精英场","modelDate");
                    $("#topInput31 input").attr("disabled",true);
                    $("#topPool31").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool31").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,31);
                }else if(poolServerId == "191"){
                    picture1(list,line1,listDate,"水果777专家场","modelDate");
                    $("#topInput32 input").attr("disabled",true);
                    $("#topPool32").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool32").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,32);
                }else if(poolServerId == "192"){
                    picture1(list,line1,listDate,"水果777至尊场","modelDate");
                    $("#topInput33 input").attr("disabled",true);
                    $("#topPool33").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool33").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,33);
                }else if(poolServerId == "197"){
                    picture1(list,line1,listDate,"玛丽水果机初级场","modelDate");
                    $("#topInput85 input").attr("disabled",true);
                    $("#topPool85").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool85").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,85);
                }else if(poolServerId == "198"){
                    picture1(list,line1,listDate,"玛丽水果机精英场","modelDate");
                    $("#topInput86 input").attr("disabled",true);
                    $("#topPool86").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool86").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,86);
                }else if(poolServerId == "199"){
                    picture1(list,line1,listDate,"玛丽水果机专家场","modelDate");
                    $("#topInput87 input").attr("disabled",true);
                    $("#topPool87").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool87").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,87);
                }else if(poolServerId == "200"){
                    picture1(list,line1,listDate,"玛丽水果机至尊场","modelDate");
                    $("#topInput88 input").attr("disabled",true);
                    $("#topPool88").val("库存值: "+ result[result.length-1].poolNum);
                    $("#taxPool88").val("抽水比例: 100(万分比)");
                    queryTotalPoolEvery(poolServerId,88);
                }
            }
        });
    }

    $("#changeType").unbind().change(function () {
        if($("#changeType option:selected").val() == "daLaoTianGong2"){
            $(".am-g-hide").addClass("hide");
            $("#daLaoTianGong2").removeClass("hide");
            crline1ePictrue("150");
            crline1ePictrue("151");
            crline1ePictrue("152");
            crline1ePictrue("153");
            crline1ePictrue("154");
        }else if($("#changeType option:selected").val() == "liKuiPiYu"){
            $(".am-g-hide").addClass("hide");
            $("#liKuiPiYu").removeClass("hide");
            crline1ePictrue("35");
            crline1ePictrue("36");
            crline1ePictrue("37");
            crline1ePictrue("38");
            crline1ePictrue("39");
            crline1ePictrue("40");
        }else if($("#changeType option:selected").val() == "carGame"){
            $(".am-g-hide").addClass("hide");
            $("#carGame").removeClass("hide");
            crline1ePictrue("26");
        }else if($("#changeType option:selected").val() == "game30"){
            $(".am-g-hide").addClass("hide");
            $("#game30").removeClass("hide");
            crline1ePictrue("27");
        }else if($("#changeType option:selected").val() == "animalsGame"){
            $(".am-g-hide").addClass("hide");
            $("#animalsGame").removeClass("hide");
            crline1ePictrue("25");
        }else if($("#changeType option:selected").val() == "lHDB"){
            $(".am-g-hide").addClass("hide");
            $("#lHDB").removeClass("hide");
            crline1ePictrue("60");
            crline1ePictrue("61");
            crline1ePictrue("62");
        }else if($("#changeType option:selected").val() == "waterBattle"){
            $(".am-g-hide").addClass("hide");
            $("#waterBattle").removeClass("hide");
            crline1ePictrue("14");
            crline1ePictrue("15");
            crline1ePictrue("16");
            crline1ePictrue("179");
        }else if($("#changeType option:selected").val() == "fightLandlord"){
            $(".am-g-hide").addClass("hide");
            $("#fightLandlord").removeClass("hide");
            crline1ePictrue("41");
        }else if($("#changeType option:selected").val() == "superLaba"){
            $(".am-g-hide").addClass("hide");
            $("#superLaba").removeClass("hide");
            crline1ePictrue("1");
            crline1ePictrue("2");
            crline1ePictrue("3");
            crline1ePictrue("4");
        }else if($("#changeType option:selected").val() == "muchMoney"){
            $(".am-g-hide").addClass("hide");
            $("#muchMoney").removeClass("hide");
            crline1ePictrue("5");
            crline1ePictrue("6");
            crline1ePictrue("7");
            crline1ePictrue("8");
        }else if($("#changeType option:selected").val() == "fourFestival"){
            $(".am-g-hide").addClass("hide");
            $("#fourFestival").removeClass("hide");
            crline1ePictrue("9");
            crline1ePictrue("10");
            crline1ePictrue("11");
            crline1ePictrue("12");
        }else if($("#changeType option:selected").val() == "cowGame"){
            $(".am-g-hide").addClass("hide");
            $("#cowGame").removeClass("hide");
            crline1ePictrue("155");
        }else if($("#changeType option:selected").val() == "goldenFlower"){
            $(".am-g-hide").addClass("hide");
            $("#goldenFlower").removeClass("hide");
            crline1ePictrue("123");
            crline1ePictrue("124");
            crline1ePictrue("125");
            crline1ePictrue("126");
        }else if($("#changeType option:selected").val() == "twentyOne"){
            $(".am-g-hide").addClass("hide");
            $("#twentyOne").removeClass("hide");
            crline1ePictrue("128");
            crline1ePictrue("129");
            crline1ePictrue("130");
        }else if($("#changeType option:selected").val() == "fourCow"){
            $(".am-g-hide").addClass("hide");
            $("#fourCow").removeClass("hide");
            crline1ePictrue("132");
            crline1ePictrue("133");
            crline1ePictrue("136");
        }else if($("#changeType option:selected").val() == "HongLouMeng"){
            $(".am-g-hide").addClass("hide");
            $("#HongLouMeng").removeClass("hide");
            crline1ePictrue("104");
            crline1ePictrue("105");
            crline1ePictrue("108");
            crline1ePictrue("111");
        }else if($("#changeType option:selected").val() == "NineLaBa"){
            $(".am-g-hide").addClass("hide");
            $("#NineLaBa").removeClass("hide");
            crline1ePictrue("156");
            crline1ePictrue("157");
            crline1ePictrue("158");
            crline1ePictrue("174");
        }else if($("#changeType option:selected").val() == "DragonTiger"){
            $(".am-g-hide").addClass("hide");
            $("#DragonTiger").removeClass("hide");
            crline1ePictrue("96");
            crline1ePictrue("99");
            crline1ePictrue("102");
            crline1ePictrue("177");
        }else if($("#changeType option:selected").val() == "KingFruitMachine"){
            $(".am-g-hide").addClass("hide");
            $("#KingFruitMachine").removeClass("hide");
            crline1ePictrue("87");
            crline1ePictrue("90");
            crline1ePictrue("93");
            crline1ePictrue("171");
        }else if($("#changeType option:selected").val() == "PUBG"){
            $(".am-g-hide").addClass("hide");
            $("#PUBG").removeClass("hide");
            crline1ePictrue("160");
            crline1ePictrue("161");
            crline1ePictrue("162");
            crline1ePictrue("184");
        }else if($("#changeType option:selected").val() == "LOL"){
            $(".am-g-hide").addClass("hide");
            $("#LOL").removeClass("hide");
            crline1ePictrue("166");
            crline1ePictrue("167");
            crline1ePictrue("168");
            crline1ePictrue("181");
        }else if($("#changeType option:selected").val() == "Fruit777"){
            $(".am-g-hide").addClass("hide");
            $("#Fruit777").removeClass("hide");
            crline1ePictrue("189");
            crline1ePictrue("190");
            crline1ePictrue("191");
            crline1ePictrue("192");
        }else if($("#changeType option:selected").val() == "MaryFruitMachine"){
            $(".am-g-hide").addClass("hide");
            $("#MaryFruitMachine").removeClass("hide");
            crline1ePictrue("197");
            crline1ePictrue("198");
            crline1ePictrue("199");
            crline1ePictrue("200");
        }
    });

    function picture1(now,line1,time,title,position) {
        var myChart = echarts.init(document.getElementById(position));
        option = {
            title: {
                text:title,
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
                data:['平衡线','实际值'],
                textStyle: {
                    color: '#7658b9'
                }
            },
            toolbox: {
                show : true,
                orient:"horizontal",                        //工具栏 icon 的布局朝向'horizontal' 'vertical'
                showTitle:true,
                feature : {
                    dataZoom : {
                        show: true,
                        yAxisIndex:false,
                        title : {
                            dataZoom : '區域缩放',
                            dataZoomReset : '區域缩放后退'
                        },
                    },
                    restore : {
                        show : true,
                        title : '还原',
                    },
                    magicType: {
                        show : true,
                        type : ['line', 'bar'],
                    },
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
            calculable : true,
            dataZoom: {
                show: true,
                realtime : true,
                start: 0,
                end:100,
                backgroundColor:"rgba(47,69,84,0)",  //组件的背景颜色
                type: 'inside',                         //slider表示有滑动块的，inside表示内置的
                fillerColor:"rgba(167,183,204,0.4)",  //选中范围的填充颜色。
                filterMode: 'filter',
                zoomOnMouseWheel:true,
            },
            series: [
                {
                    name:'平衡线',
                    type:'line',
                    data:line1,
                    itemStyle:{
                        normal:{
                            lineStyle:{
                                width:3,
                                type:'solid',  //'dotted'虚线 'solid'实线
                                color:'red'
                            }
                        }
                    },
                },
                {
                    name:'实际值',
                    type:'line',
                    data:now,
                    itemStyle:{
                        normal:{
                            lineStyle:{
                                width:2,
                                type:'solid',  //'dotted'虚线 'solid'实线
                                color:'blue'
                            }
                        }
                    },
                }
            ]
        };
        myChart.setOption(option);
    }

    function picture(now,line1,line2,put1,put2,time,title,position) {
        var myChart = echarts.init(document.getElementById(position));
        option = {
            title: {
                text:title,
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
                data:['吃1','吃2','放1','放2','实际值'],
                textStyle: {
                    color: '#7658b9'
                }
            },
            toolbox: {
                show : true,
                orient:"horizontal",                        //工具栏 icon 的布局朝向'horizontal' 'vertical'
                showTitle:true,
                feature : {
                    dataZoom : {
                        show: true,
                        yAxisIndex:false,
                        title : {
                            dataZoom : '區域缩放',
                            dataZoomReset : '區域缩放后退'
                        },
                    },
                    restore : {
                        show : true,
                        title : '还原',
                    },
                    magicType: {
                        show : true,
                        type : ['line', 'bar'],
                    },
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
            calculable : true,
            dataZoom: {
                show: true,
                realtime : true,
                start: 0,
                end:100,
                backgroundColor:"rgba(47,69,84,0)",  //组件的背景颜色
                type: 'inside',                         //slider表示有滑动块的，inside表示内置的
                fillerColor:"rgba(167,183,204,0.4)",  //选中范围的填充颜色。
                filterMode: 'filter',
                zoomOnMouseWheel:true,
            },
            series: [
                {
                    name:'吃1',
                    type:'line',
                    data:line1,
                    itemStyle:{
                        normal:{
                            lineStyle:{
                                width:1,
                                type:'dotted'  //'dotted'虚线 'solid'实线
                            }
                        }
                    },
                },
                {
                    name:'吃2',
                    type:'line',
                    data:line2,
                    itemStyle:{
                        normal:{
                            lineStyle:{
                                width:1,
                                type:'dotted'  //'dotted'虚线 'solid'实线
                            }
                        }
                    },
                },
                {
                    name:'放1',
                    type:'line',
                    data:put1,
                    itemStyle:{
                        normal:{
                            lineStyle:{
                                width:1,
                                type:'dotted',  //'dotted'虚线 'solid'实线
                                color:'green'
                            }
                        }
                    },
                },
                {
                    name:'放2',
                    type:'line',
                    data:put2,
                    itemStyle:{
                        normal:{
                            lineStyle:{
                                width:1,
                                type:'dotted'  //'dotted'虚线 'solid'实线
                            }
                        }
                    },
                },
                {
                    name:'实际值',
                    type:'line',
                    data:now,
                    itemStyle:{
                        normal:{
                            lineStyle:{
                                width:2,
                                type:'solid',  //'dotted'虚线 'solid'实线
                                color:'blue'
                            }
                        }
                    },
                }
            ]
        };
        myChart.setOption(option);
    }

    $("#topbtn2").unbind().click(function () {
        $("#key").val("150");
        $("#value").val("");
        $("#myModalLabel").text("宾果捕鱼百炮");
        crline1ePictrueModel("150");
        userInGameInfo("150");
    });
    $("#topbtn3").unbind().click(function () {
        $("#key").val("151");
        $("#value").val("");
        $("#myModalLabel").text("宾果捕鱼千炮");
        crline1ePictrueModel("151");
        userInGameInfo("151");
    });
    $("#topbtn4").unbind().click(function () {
        $("#key").val("152");
        $("#value").val("");
        $("#myModalLabel").text("宾果捕鱼万炮");
        crline1ePictrueModel("152");
        userInGameInfo("152");
    });
    $("#topbtn411").unbind().click(function () {
        $("#key").val("153");
        $("#value").val("");
        $("#myModalLabel").text("宾果捕鱼10万炮");
        crline1ePictrueModel("153");
        userInGameInfo("153");
    });
    $("#topbtn422").unbind().click(function () {
        $("#key").val("154");
        $("#value").val("");
        $("#myModalLabel").text("宾果捕鱼30万炮");
        crline1ePictrueModel("154");
        userInGameInfo("154");
    });

    $("#topbtn6").unbind().click(function () {
        $("#key").val("36");
        $("#value").val("");
        $("#myModalLabel").text("李逵劈鱼百炮");
        crline1ePictrueModel("36");
        userInGameInfo("36");
    });
    $("#topbtn7").unbind().click(function () {
        $("#key").val("37");
        $("#value").val("");
        $("#myModalLabel").text("李逵劈鱼千炮");
        crline1ePictrueModel("37");
        userInGameInfo("37");
    });
    $("#topbtn8").unbind().click(function () {
        $("#key").val("38");
        $("#value").val("");
        $("#myModalLabel").text("李逵劈鱼万炮");
        crline1ePictrueModel("38");
        userInGameInfo("38");
    });
    $("#topbtn811").unbind().click(function () {
        $("#key").val("39");
        $("#value").val("");
        $("#myModalLabel").text("李逵劈鱼10万炮");
        crline1ePictrueModel("39");
        userInGameInfo("39");
    });
    $("#topbtn822").unbind().click(function () {
        $("#key").val("40");
        $("#value").val("");
        $("#myModalLabel").text("李逵劈鱼30万炮");
        crline1ePictrueModel("40");
        userInGameInfo("40");
    });

    $("#topbtn10").unbind().click(function () {
        $("#key").val("22");
        $("#value").val("");
        $("#myModalLabel").text("水果机初级");
        crline1ePictrueModel("22");
        userInGameInfo("22");
    });
    $("#topbtn11").unbind().click(function () {
        $("#key").val("23");
        $("#value").val("");
        $("#myModalLabel").text("水果机精英");
        crline1ePictrueModel("23");
        userInGameInfo("23");
    });
    $("#topbtn12").unbind().click(function () {
        $("#key").val("24");
        $("#value").val("");
        $("#myModalLabel").text("水果机专家");
        crline1ePictrueModel("24");
        userInGameInfo("24");
    });

    $("#topbtn16").unbind().click(function () {
        $("#key").val("26");
        $("#value").val("");
        $("#myModalLabel").text("奔驰宝马");
        crline1ePictrueModel("26");
        userInGameInfo("26");
    });

    $("#topbtn20").unbind().click(function () {
        $("#key").val("27");
        $("#value").val("");
        $("#myModalLabel").text("百家乐");
        crline1ePictrueModel("27");
        userInGameInfo("27");
    });

    $("#topbtn24").unbind().click(function () {
        $("#key").val("25");
        $("#value").val("");
        $("#myModalLabel").text("飞禽走兽");
        crline1ePictrueModel("25");
        userInGameInfo("25");
    });

    $("#topbtn26").unbind().click(function () {
        $("#key").val("60");
        $("#value").val("");
        $("#myModalLabel").text("连环夺宝初级");
        crline1ePictrueModel("60");
        userInGameInfo("60");
    });
    $("#topbtn27").unbind().click(function () {
        $("#key").val("61");
        $("#value").val("");
        $("#myModalLabel").text("连环夺宝精英");
        crline1ePictrueModel("61");
        userInGameInfo("61");
    });
    $("#topbtn28").unbind().click(function () {
        $("#key").val("62");
        $("#value").val("");
        $("#myModalLabel").text("连环夺宝专家");
        crline1ePictrueModel("62");
        userInGameInfo("62");
    });

    $("#topbtn30").unbind().click(function () {
        $("#key").val("14");
        $("#value").val("");
        $("#myModalLabel").text("水浒传初级场");
        crline1ePictrueModel("14");
        userInGameInfo("14");
    });
    $("#topbtn31").unbind().click(function () {
        $("#key").val("15");
        $("#value").val("");
        $("#myModalLabel").text("水浒传精英场");
        crline1ePictrueModel("15");
        userInGameInfo("15");
    });
    $("#topbtn32").unbind().click(function () {
        $("#key").val("16");
        $("#value").val("");
        $("#myModalLabel").text("水浒传专家场");
        crline1ePictrueModel("16");
        userInGameInfo("16");
    });
    // $("#topbtn33").unbind().click(function () {
    //     $("#key").val("179");
    //     $("#value").val("");
    //     $("#myModalLabel").text("水浒传至尊场");
    //     crline1ePictrueModel("179");
    //     userInGameInfo("179");
    // });

    $("#topbtn36").unbind().click(function () {
        $("#key").val("2");
        $("#value").val("");
        $("#myModalLabel").text("水果拼盘初级");
        crline1ePictrueModel("2");
        userInGameInfo("2");
    });
    $("#topbtn37").unbind().click(function () {
        $("#key").val("3");
        $("#value").val("");
        $("#myModalLabel").text("水果拼盘精英");
        crline1ePictrueModel("3");
        userInGameInfo("3");
    });
    $("#topbtn38").unbind().click(function () {
        $("#key").val("4");
        $("#value").val("");
        $("#myModalLabel").text("水果拼盘专家");
        crline1ePictrueModel("4");
        userInGameInfo("4");
    });

    $("#topbtn40").unbind().click(function () {
        $("#key").val("6");
        $("#value").val("");
        $("#myModalLabel").text("多福多财初级");
        crline1ePictrueModel("6");
        userInGameInfo("6");
    });
    $("#topbtn41").unbind().click(function () {
        $("#key").val("7");
        $("#value").val("");
        $("#myModalLabel").text("多福多财精英");
        crline1ePictrueModel("7");
        userInGameInfo("7");
    });
    $("#topbtn42").unbind().click(function () {
        $("#key").val("8");
        $("#value").val("");
        $("#myModalLabel").text("多福多财专家");
        crline1ePictrueModel("8");
        userInGameInfo("8");
    });

    $("#topbtn44").unbind().click(function () {
        $("#key").val("10");
        $("#value").val("");
        $("#myModalLabel").text("大四喜初级");
        crline1ePictrueModel("10");
        userInGameInfo("10");
    });
    $("#topbtn45").unbind().click(function () {
        $("#key").val("11");
        $("#value").val("");
        $("#myModalLabel").text("大四喜精英");
        crline1ePictrueModel("11");
        userInGameInfo("11");
    });
    $("#topbtn46").unbind().click(function () {
        $("#key").val("12");
        $("#value").val("");
        $("#myModalLabel").text("大四喜专家");
        crline1ePictrueModel("12");
        userInGameInfo("12");
    });
    $("#topbtn47").unbind().click(function () {
        $("#key").val("155");
        $("#value").val("");
        $("#myModalLabel").text("百人牛牛");
        crline1ePictrueModel("155");
        userInGameInfo("155");
    });

    $("#topbtn53").unbind().click(function () {
        $("#key").val("128");
        $("#value").val("");
        $("#myModalLabel").text("21点初级场");
        crline1ePictrueModel("128");
        userInGameInfo("128");
    });
    $("#topbtn54").unbind().click(function () {
        $("#key").val("129");
        $("#value").val("");
        $("#myModalLabel").text("21点精英场");
        crline1ePictrueModel("129");
        userInGameInfo("129");
    });
    $("#topbtn55").unbind().click(function () {
        $("#key").val("130");
        $("#value").val("");
        $("#myModalLabel").text("21点专家场");
        crline1ePictrueModel("130");
        userInGameInfo("130");
    });

    $("#topbtn57").unbind().click(function () {
        $("#key").val("132");
        $("#value").val("");
        $("#myModalLabel").text("四人牛牛初级场");
        crline1ePictrueModel("132");
        userInGameInfo("132");
    });
    $("#topbtn58").unbind().click(function () {
        $("#key").val("133");
        $("#value").val("");
        $("#myModalLabel").text("四人牛牛精英场");
        crline1ePictrueModel("133");
        userInGameInfo("133");
    });
    $("#topbtn59").unbind().click(function () {
        $("#key").val("136");
        $("#value").val("");
        $("#myModalLabel").text("四人牛牛专家场");
        crline1ePictrueModel("136");
        userInGameInfo("136");
    });

    $("#topbtn61").unbind().click(function () {
        $("#key").val("105");
        $("#value").val("");
        $("#myModalLabel").text("发财熊猫初级场");
        crline1ePictrueModel("105");
        userInGameInfo("105");
    });
    $("#topbtn62").unbind().click(function () {
        $("#key").val("108");
        $("#value").val("");
        $("#myModalLabel").text("发财熊猫精英场");
        crline1ePictrueModel("108");
        userInGameInfo("108");
    });
    $("#topbtn63").unbind().click(function () {
        $("#key").val("111");
        $("#value").val("");
        $("#myModalLabel").text("发财熊猫专家场");
        crline1ePictrueModel("111");
        userInGameInfo("111");
    });

    $("#topbtn65").unbind().click(function () {
        $("#key").val("96");
        $("#value").val("");
        $("#myModalLabel").text("龙盘虎踞初级场");
        crline1ePictrueModel("96");
        userInGameInfo("96");
    });
    $("#topbtn66").unbind().click(function () {
        $("#key").val("99");
        $("#value").val("");
        $("#myModalLabel").text("龙盘虎踞精英场");
        crline1ePictrueModel("99");
        userInGameInfo("99");
    });
    $("#topbtn67").unbind().click(function () {
        $("#key").val("102");
        $("#value").val("");
        $("#myModalLabel").text("龙盘虎踞专家场");
        crline1ePictrueModel("102");
        userInGameInfo("102");
    });
    // $("#topbtn68").unbind().click(function () {
    //     $("#key").val("177");
    //     $("#value").val("");
    //     $("#myModalLabel").text("龙盘虎踞至尊场");
    //     crline1ePictrueModel("177");
    //     userInGameInfo("177");
    // });
    $("#topbtn71").unbind().click(function () {
        $("#key").val("156");
        $("#value").val("");
        $("#myModalLabel").text("九线拉霸初级场");
        crline1ePictrueModel("156");
        userInGameInfo("156");
    });
    $("#topbtn72").unbind().click(function () {
        $("#key").val("157");
        $("#value").val("");
        $("#myModalLabel").text("九线拉霸精英场");
        crline1ePictrueModel("157");
        userInGameInfo("157");
    });
    $("#topbtn73").unbind().click(function () {
        $("#key").val("158");
        $("#value").val("");
        $("#myModalLabel").text("九线拉霸专家场");
        crline1ePictrueModel("158");
        userInGameInfo("158");
    });
    $("#topbtn734").unbind().click(function () {
        $("#key").val("174");
        $("#value").val("");
        $("#myModalLabel").text("九线拉霸至尊场");
        crline1ePictrueModel("174");
        userInGameInfo("174");
    });

    $("#topbtn75").unbind().click(function () {
        $("#key").val("87");
        $("#value").val("");
        $("#myModalLabel").text("财神水果机初级场");
        crline1ePictrueModel("87");
        userInGameInfo("87");
    });
    $("#topbtn76").unbind().click(function () {
        $("#key").val("90");
        $("#value").val("");
        $("#myModalLabel").text("财神水果机精英场");
        crline1ePictrueModel("90");
        userInGameInfo("90");
    });
    $("#topbtn77").unbind().click(function () {
        $("#key").val("93");
        $("#value").val("");
        $("#myModalLabel").text("财神水果机专家场");
        crline1ePictrueModel("93");
        userInGameInfo("93");
    });
    // $("#topbtn78").unbind().click(function () {
    //     $("#key").val("171");
    //     $("#value").val("");
    //     $("#myModalLabel").text("财神水果机至尊场");
    //     crline1ePictrueModel("171");
    //     userInGameInfo("171");
    // });

    $("#topbtn79").unbind().click(function () {
        $("#key").val("160");
        $("#value").val("");
        $("#myModalLabel").text("刺激战场初级场");
        crline1ePictrueModel("160");
        userInGameInfo("160");
    });

    $("#topbtn80").unbind().click(function () {
        $("#key").val("161");
        $("#value").val("");
        $("#myModalLabel").text("刺激战场精英场");
        crline1ePictrueModel("161");
        userInGameInfo("161");
    });

    $("#topbtn81").unbind().click(function () {
        $("#key").val("162");
        $("#value").val("");
        $("#myModalLabel").text("刺激战场专家场");
        crline1ePictrueModel("162");
        userInGameInfo("162");
    });

    // $("#topbtn814").unbind().click(function () {
    //     $("#key").val("184");
    //     $("#value").val("");
    //     $("#myModalLabel").text("刺激战场至尊场");
    //     crline1ePictrueModel("184");
    //     userInGameInfo("184");
    // });

    $("#topbtn82").unbind().click(function () {
        $("#key").val("166");
        $("#value").val("");
        $("#myModalLabel").text("英雄联盟初级场");
        crline1ePictrueModel("166");
        userInGameInfo("166");
    });

    $("#topbtn83").unbind().click(function () {
        $("#key").val("167");
        $("#value").val("");
        $("#myModalLabel").text("英雄联盟精英场");
        crline1ePictrueModel("167");
        userInGameInfo("167");
    });

    $("#topbtn84").unbind().click(function () {
        $("#key").val("168");
        $("#value").val("");
        $("#myModalLabel").text("英雄联盟专家场");
        crline1ePictrueModel("168");
        userInGameInfo("168");
    });

    // $("#topbtn844").unbind().click(function () {
    //     $("#key").val("181");
    //     $("#value").val("");
    //     $("#myModalLabel").text("英雄联盟至尊场");
    //     crline1ePictrueModel("181");
    //     userInGameInfo("181");
    // });

    $("#topbtn30").unbind().click(function () {
        $("#key").val("189");
        $("#value").val("");
        $("#myModalLabel").text("水果777初级场");
        crline1ePictrueModel("189");
        userInGameInfo("189");
    });

    $("#topbtn31").unbind().click(function () {
        $("#key").val("190");
        $("#value").val("");
        $("#myModalLabel").text("水果777精英场");
        crline1ePictrueModel("190");
        userInGameInfo("190");
    });

    $("#topbtn32").unbind().click(function () {
        $("#key").val("191");
        $("#value").val("");
        $("#myModalLabel").text("水果777专家场");
        crline1ePictrueModel("191");
        userInGameInfo("191");
    });

    $("#topbtn33").unbind().click(function () {
        $("#key").val("192");
        $("#value").val("");
        $("#myModalLabel").text("水果777至尊场");
        crline1ePictrueModel("192");
        userInGameInfo("192");
    });


    $("#topbtn85").unbind().click(function () {
        $("#key").val("197");
        $("#value").val("");
        $("#myModalLabel").text("玛丽水果机初级场");
        crline1ePictrueModel("197");
        userInGameInfo("197");
    });

    $("#topbtn86").unbind().click(function () {
        $("#key").val("198");
        $("#value").val("");
        $("#myModalLabel").text("玛丽水果机精英场");
        crline1ePictrueModel("198");
        userInGameInfo("198");
    });

    $("#topbtn87").unbind().click(function () {
        $("#key").val("199");
        $("#value").val("");
        $("#myModalLabel").text("玛丽水果机专家场");
        crline1ePictrueModel("199");
        userInGameInfo("199");
    });

    $("#topbtn88").unbind().click(function () {
        $("#key").val("200");
        $("#value").val("");
        $("#myModalLabel").text("玛丽水果机至尊场");
        crline1ePictrueModel("200");
        userInGameInfo("200");
    });



    $("#refresh").unbind().click(function () {
        crline1ePictrueModel($("#key").val());
        userInGameInfo($("#key").val());
    });

    // $("#changeNow").unbind().click(function () {
    //     if($("#value").val() == 0){
    //         clickautohide(2);
    //         return;
    //     }else if(!isPInt($("#value").val())){
    //         clickautohide(1);
    //         return;
    //     };
    //     $.ajax({
    //         type : "POST",
    //         url : ctx+"/backstage/lake/lakeModify",
    //         data : {key:$("#key").val(),value:$("#value").val()},
    //         success : function(result) {
    //             // crline1ePictrue();
    //             $("#myModal").modal("hide");
    //         }
    //     });
    // });

    //提示消息
    function clickautohide(i){
        var tip = "";
        switch(i){
            case 1:
                tip = "非法字符,請輸入正整數!";
                break;
            case 2:
                tip = "輸入數字不能为空！";
                break;
            case 3:
                tip = "調整成功!";
                break;
            case 4:
                tip = "設置代理成功!";
                break;
            case 5:
                tip = "封殺玩家賬號成功!";
                break;
            case 6:
                tip = "操作失敗!";
                break;
            case 7:
                tip = "封殺玩家賬號失敗!";
                break;
            case 8:
                tip = "解凍玩家賬號成功!";
                break;
            case 9:
                tip = "取消代理成功!";
                break;
            case 10:
                tip = "設置成功!";
                break;
            case 11:
                tip = "抽取值不能超过现有值!";
                break;
            case 12:
                tip = "银行余额不足,請重新輸入!";
                break;
        }
        ZENG.msgbox.show(tip, i, 3000);
    }

    //放
    $("#outDo").unbind().click(function () {
        if ($("#out").val() == "" || $("#out").val() == null) {
            clickautohide(2);
            return;
        }

        if (!isPInt($("#out").val())) {
            clickautohide(1);
            return;
        }
        $.ajax({
            type: "POST",  //提交方式
            url: ctx + "/backstage/lake/out",//路径
            data: {InOut: $("#out").val(), key:$("#key").val()},//數据，这里使用的是Json格式进行传输
            success: function (result) {//返回數据根據结果进行相应的处理
                if(result.status == "failure"){
                    crline1ePictrueModel($("#key").val());
                    clickautohide(12);
                    $("#out").val("");
                }else{
                    crline1ePictrueModel($("#key").val());
                    clickautohide(3);
                    $("#out").val("");
                    $("#InOutTotal").val("總抽水: " + result.InOutTotal);
                }
            }
        });
    });

    //收
    $("#inDo").unbind().click(function () {
        if ($("#in").val() == "" || $("#in").val() == null) {
            clickautohide(2)
            return;
        }

        if (!isPInt($("#in").val())) {
            clickautohide(1)
            return;
        }
        $.ajax({
            type: "POST",  //提交方式
            url: ctx + "/backstage/lake/in",//路径
            data: {InOut: $("#in").val(),key:$("#key").val()},
            success: function (result) {
                if(result.status == "failure"){
                    clickautohide(11);
                    $("#in").val("");
                    return ;
                }
                crline1ePictrueModel($("#key").val());
                crline1ePictrue($("#key").val());
                clickautohide(3);
                $("#in").val("");
                $("#InOutTotal").val("總抽水: " + result.InOutTotal);
            }
        });
    });

    /*------------------------------------------------ 控制框 ---------------------------------------------------*/
    //封殺
    $("#closedAccount").unbind().click(function () {
        $.ajax({
            type: "post",
            url: ctx+ "/backstage/lake/kickUser",
            data: {userid:$("#useridNeed").val()},
            dataType: "json",
            success: function(data){
                if(data.state == "success") {
                    clickautohide(5);
                    // var queryIn = TableInit();
                    // queryIn.Init();
                    $('#myModal').modal('close');
                }
            },
            error:function () {
                clickautohide(6);
            }
        });
    });

    //解封
    $("#openAccount").unbind().click(function () {
        $.ajax({
            type: "post",
            url: ctx+ "/backstage/lake/openUser",
            data: {userid:$("#useridNeed").val()},
            dataType: "json",
            success: function(data){
                clickautohide(8);
                $('#myModal').modal('close');
                // var queryIn = TableInit();
                // queryIn.Init();
            },
            error:function () {
                clickautohide(6);
            }
        });
    });

    $("#addWhite").unbind().click(function () {
        //判断为正整數
        var te= /^[1-9]+[0-9]*]*$/;
        if (!te.test($("#addWhiteNum").val())){
            clickautohide(1);
            return;
        }

        //判断不为空
        if($("#addWhiteNum").val() == null || $("#addWhiteNum").val() ==""){
            $("#addWhiteNum").focus();
            clickautohide(2);
            return;
        }

        $.ajax({
            type: "post",
            url: ctx+ "/backstage/lake/setWhite",
            data: {ctrScore:$("#addWhiteNum").val(),userId:$("#useridNeed").val(),poolServerId:$("#poolServerId").val(), totalCoinShowNeed:$("#totalCoinShowNeed").val(),NetGameScoreShowNeed:$("#NetGameScoreShowNeed").val()},
            dataType: "json",
            success: function(data){
                clickautohide(10);
                userInGameInfo();
                $('#myModal1').modal('close');
            }
        });
    });

    $("#addBlack").unbind().click(function () {
        //判断为正整數
        var te= /^[1-9]+[0-9]*]*$/;
        if (!te.test($("#addBlackNum").val())){
            clickautohide(1);
            return;
        }

        //判断不为空
        if($("#addBlackNum").val() == null || $("#addBlackNum").val() ==""){
            $("#addBlackNum").focus();
            clickautohide(2);
            return;
        }

        $.ajax({
            type: "post",
            url: ctx+ "/backstage/lake/setBlack",
            data: {ctrScore:$("#addBlackNum").val(),userId:$("#useridNeed").val(),poolServerId:$("#poolServerId").val(), totalCoinShowNeed:$("#totalCoinShowNeed").val(),NetGameScoreShowNeed:$("#NetGameScoreShowNeed").val(),description:$("#setDescription").val(),cProbability:$("#setProbabilityNum").val()},
            dataType: "json",
            success: function(data){
                clickautohide(10);
                userInGameInfo();
                $('#myModal1').modal('close');
            }
        });
    });
    /*--------------------------------------------- 控制框结束 ------------------------------------------------*/
    function isPInt(str) {
        var g = /^[1-9]*[1-9][0-9]*$/;
        return g.test(str);
    }
})();

var resultGet;
//表格數据显示
function userInGameInfo(poolServerId) {
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/backstage/lake/RoomUserInfo",//路径
        data: {poolServerId:poolServerId},//數据，这里使用的是Json格式进行传输
        success: function (result) {//返回數据根據结果进行相应的处理
            resultGet = result;
            var html = "";
            for(var i=0;i<result.length;i++){
                var status;
                $("#NickNameShow").val("");
                $("#useridShow").val("");
                $("#useridNeed").val("");
                $("#totalCoinShow").val("");
                $("#totalCoinShowNeed").val("");
                $("#NetGameScoreShow").val("");
                $("#NetGameScoreShowNeed").val("");
                $("#status").val("");
                $("#poolServerId").val("");
                $("#poolServerIdNeed").val("");

                $("#poolServerId").val(poolServerId);
                $("#poolServerIdNeed").val(poolServerId);
                $("#NickNameShow").val("暱稱: "+ result[i].NickName);
                $("#useridShow").val("ID: "+result[i].userId);
                $("#useridNeed").val(result[i].userId);
                $("#totalCoinShow").val("總金幣: "+ result[i].totalScore);
                $("#NetGameScoreShow").val("輸贏情况: "+result[i].netGameScore);
                $("#totalCoinShowNeed").val(result[i].totalScore);
                $("#NetGameScoreShowNeed").val(result[i].netGameScore);

                var status = "状态: ";
                if(result[i].closed == 0){
                    status += "正常";
                }else if(result[i].closed == 1){
                    status += "封号";
                }
                $("#status").val(status);
                html +=  '<tr>'+
                    '<td>'+result[i].userId+'</td>'+
                    '<td>'+result[i].NickName+'</td>'+
                    '<td>'+result[i].totalScore+'</td>'+
                    '<td>'+result[i].score+'</td>'+
                    '<td>'+result[i].insureScore+'</td>'+
                    '<td>'+result[i].buyScore+'</td>'+
                    '<td>'+result[i].sellScore+'</td>'+
                    '<td>'+result[i].ctroScore+'</td>'+
                    '<td>'+result[i].probability+'</td>'+
                    '<td>'+result[i].netGameScore+'</td>'+
                    '<td>'+result[i].userIp+'</td>'+
                    '<td>'+result[i].userMachine+'</td>';
                if(result[i].closed == 0) {
                    status = "正常";
                }else if(result[i].closed == 1){
                    status = "封号";
                }
                if(result[i].ctroScore>0){
                    if(result[i].probability>100){
                        status += "/白名单"
                    }else if(result[i].probability<100 && result[i].probability>0){
                        status += "/黑名单"
                    }
                }
                html +=     '<td>'+status+'</td>'+
                    '<td><button id="manager" class="am-btn am-btn-primary" data-am-modal="{target: \'#myModal1\', closeViaDimmer: 0}" onclick="managerGetInfo(\''+result[i].userId+'\')" type="button" >管理</button></td>'+
                    '</tr>';
            }
            $("#mainBody").empty().append(html);
        }
    });
}

function managerGetInfo(data) {
    for(var i =0;i<resultGet.length;i++){
        if(data == resultGet[i].userId) {
            $("#addWhiteNum").val("");
            $("#addBlackNum").val("");
            var status;
            $("#NickNameShow").val("");
            $("#useridShow").val("");
            $("#useridNeed").val("");
            $("#totalCoinShow").val("");
            $("#NetGameScoreShow").val("");
            $("#status").val("");
            // $("#poolServerId").val("");
            //
            // $("#poolServerId").val(poolServerId);
            // $("#poolServerIdNeed").val(poolServerId);
            $("#NickNameShow").val("暱稱: "+ resultGet[i].NickName);
            $("#useridShow").val("ID: "+resultGet[i].userId);
            $("#useridNeed").val(resultGet[i].userId);
            $("#totalCoinShow").val("總金幣: "+ resultGet[i].totalScore);
            $("#NetGameScoreShow").val("輸贏情况: "+resultGet[i].netGameScore);
            var status = "状态: ";
            if(resultGet[i].closed == 0){
                status += "正常";
            }else if(resultGet[i].closed == 1){
                status += "封号";
            }
            $("#status").val(status);
        }
    }
    // if( $("#poolServerIdNeed").val() == "25"){
    //     $("#numWhite").addClass("hide");
    //     $("#numBlack").addClass("hide");
    // }else{
    //     $("#numWhite").removeClass("hide");
    //     $("#numBlack").removeClass("hide");
    // }
}