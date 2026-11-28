/*红色条为封号玩家,绿色为至尊玩家*/
var languageNow = 0;
var languageDate = 'zh-CN';
var exRate = 0;
var decimal = 0;
var prompt = [];
$(".EN").each(function () {
    $(this).removeClass("language-dis").addClass("language-dis")
})

$(".CN").each(function () {
    $(this).removeClass("language-dis").addClass("language-dis")
})
$.ajax({
    type: "post",
    url: ctx+ "/usergold/userScoreInfo/language",
    dataType: "json",
    success: function(data){
        languageNow = data.language;
        exRate = data.exRate;
        decimal = data.decimal;
        if (languageNow == 0){
            languageDate = 'zh-CN';
            prompt = [
                "非法字符,請輸入-1000~1000的整數!",
                "未輸入作弊率!",
                "未輸入作弊分數!",
                "非法字符,請輸入正整數!",
                "封殺玩家賬號成功!",
                "操作失敗!",
                "封殺玩家賬號失敗!",
                "解凍玩家賬號成功!",
                "取消代理成功!",
                "設置成功!",
                "設置失敗!",
                "該用戶金幣不為0!",
                "不能給自己轉賬!",
                "轉賬成功!",
                "操作成功!",
                "請輸入大於零的數(最多保留兩位小數)!",
                "暱稱已存在請重新輸入!",
                "請選擇用戶!"]
        }else if(languageNow == 1){
            languageDate = 'en';
            prompt = [
                "Please enter -1000~1000 integer!",
                "No cheating rate entered!",
                "No cheating score entered!",
                "Please enter a positive integer!",
                "Blocked player account success!",
                "Operation failure!",
                "Blocked player account failure!",
                "Unlock player account success!",
                "Cancel agent successful!",
                "Operation success!",
                "Operation failure!",
                "Gold is not zero!",
                "Can't transfer to yourself!",
                "Transfer success!",
                "Operation success!",
                "Please enter a number greater than zero (two decimal places at most)!",
                "Nickname already exists!",
                "Please select data!"]
        }

        //1.初始化Table
        var oTable = new TableInit(data.language);
        oTable.Init();
        DatetimeBegin(languageDate);
        DatetimeEnd(languageDate);
        DatetimeSearch(languageDate);
    }
});
$("#managerall").unbind().click( function () {
    var getSelectRows = $('#maintable').bootstrapTable('getSelections');//获取選擇行數据
    var nickName = "";
    if(getSelectRows.length<=20 && getSelectRows.length>0){
        for (var i = 0; i < getSelectRows.length; i++) {//循环读取选中行數据
            if(i == getSelectRows.length-1){
                nickName += getSelectRows[i].NickName;
            }else {
                nickName += getSelectRows[i].NickName+", ";//获取選擇行的值
            }
        }
        $("#NickNameShowall").val(nickName);
        $('#myModalall').modal();
    }else{
        clickautohide(20)
    }

});


$("#setProbabilityAll").unbind().click(function () {
    //判断不为空
    if($("#setProbabilityNumAll").val() == null || $("#setProbabilityNumAll").val() ==""){
        $("#setProbabilityNumAll").focus();
        clickautohide(2);
        return;
    }
    if($("#setScoreNumAll").val() == null || $("#setScoreNumAll").val() ==""){
        $("#setScoreNumAll").focus();
        clickautohide(3);
        return;
    }

    //判断为整數
    var tePro= /^-?[0-9]\d*$/;
    if (!tePro.test($("#setProbabilityNumAll").val()) && $("#setProbabilityNum").val() >= -1000 && $("#setProbabilityNum").val() <= 1000){
        clickautohide(1);
        return;
    }

    //判断为大於零的小數
    var teScore= /^[+]?(([0-9]\d*[.]?)|(0.))(\d{0,2})?$/;
    if (!teScore.test($("#setScoreNumAll").val())){
        clickautohide(18);
        $("#setScoreNumAll").focus();
        return;
    }

    var getSelectRows = JSON.stringify($('#maintable').bootstrapTable('getSelections'));//获取選擇行數据
    $.ajax({
        type: "post",
        url: ctx+ "/usergold/userScoreInfo/setProbabilitys",
        data: {setProbabilityAll: getSelectRows,ctrScore:$("#setScoreNumAll").val(),description:$("#setDescriptionAll").val(),probability:$("#setProbabilityNumAll").val(),NewUser:$("#typeUser").val()},
        dataType: "json",
        traditional: true,
        success: function(data){
            clickautohide(10);
            $('#myModalall').modal('close');
            var oTable = new TableInit(languageNow);
            oTable.Init();
            $("#setProbabilityNumAll").val("")
            $("#setScoreNumAll").val("")
            $("#setDescriptionAll").val("")
        }
    });
});


$("#closedAccountall").unbind().click(function () {
    var getSelectRows = JSON.stringify($('#maintable').bootstrapTable('getSelections'));//获取選擇行數据
    $.ajax({
        type: "post",
        url: ctx+ "/usergold/userScoreInfo/kickUsers",
        data: {userids:getSelectRows},
        dataType: "json",
        success: function(data){
            if(data.state == "success") {
                clickautohide(5);
                $('#myModalall').modal('close');
                var queryIn = TableInit(languageNow);
                queryIn.Init();

            }
        },
        error:function () {
            clickautohide(6);
        }
    });
});

$("#openAccountall").unbind().click(function () {
    var getSelectRows =JSON.stringify($('#maintable').bootstrapTable('getSelections'));//获取選擇行數据
    $.ajax({
        type: "post",
        url: ctx+ "/usergold/userScoreInfo/openUsers",
        data: {userids:getSelectRows},
        dataType: "json",
        success: function(data){
            clickautohide(8);
            $('#myModalall').modal('close');
            var queryIn = TableInit(languageNow);
            queryIn.Init();
        },
        error:function () {
            clickautohide(6);
        }
    });
});

//查詢
$("#query").unbind().click(function () {
    //1.初始化Table
    var queryInfo = TableInit(languageNow);
    queryInfo.Init();
});

//重置
$("#reset").unbind().click(function () {
    $("#userid").val("");
    $("#NickName").val("");
    $("#username").val("");
    $("#ipList").val("");
    $("#registerDateBegin").val("");
    $("#registerDateEnd").val("");
    $("#isCustomer").val(0);
});

function toPage() {
    var pageNum = $("#pageNum").val();
    if (pageNum) {
        $('#maintable').bootstrapTable('selectPage', parseInt(pageNum));
    }
};

$("#modifyNickName").unbind().click(function () {
   if($("#newNickName").val() == null || $("#newNickName").val() == ""){
       clickautohide(18);
       return;
   }

    $.ajax({
        type: "post",
        url: ctx+ "/usergold/userScoreInfo/modifyNickName",
        data: { useridNeed:$("#useridNeed").val(),newNickName:$("#newNickName").val()},
        dataType: "json",
        success: function(data){
            if(data.stutas == "success"){
                clickautohide(10);
                var oTable = new TableInit(languageNow);
                oTable.Init();
            }else if(data.stutas == "have"){
                clickautohide(19);
            }
        }
    });
});

function DatetimeBegin(languageDate) {
    $('#datetimepicker1').datetimepicker({
        language: languageDate,//显示中文
        format: 'yyyy-mm-dd',//显示格式
        minView: "month",//設置只显示到月份
        initialDate: new Date(),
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
};

function DatetimeEnd(languageDate) {
    $('#datetimepicker2').datetimepicker({
        language: languageDate,//显示中文
        format: 'yyyy-mm-dd',//显示格式
        minView: "month",//設置只显示到月份
        initialDate: new Date(),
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
};


function DatetimeSearch(languageDate) {
    $('#datetimepicker3').datetimepicker({
        language: languageDate,//显示中文
        format: 'yyyy-mm-dd',//显示格式
        minView: "month",//設置只显示到月份
        initialDate: new Date(),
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
};

//管理按钮
function AddFunctionAltyButton(value,row,index) {
    if (languageNow == 0){
        return[
            '<button id="manager" class="btn btn-primary" data-am-modal="{target: \'#myModal\', closeViaDimmer: 0}" type="button" >管理</button>'
        ].join("")
    }else if(languageNow == 1){
        return[
            '<button id="manager" class="btn btn-primary" data-am-modal="{target: \'#myModal\', closeViaDimmer: 0}" type="button" >Management</button>'
        ].join("")
    }
}

//状态判断
window.operateEvents = {
    "click #manager":function(e,value,row,index){
        $("#NickNameShow").val("");
        $("#useridShow").val("");
        $("#useridNeed").val("");
        $("#totalCoinShow").val("");
        $("#NetGameScoreShow").val("");
        $("#totalCoinShowNeed").val("");
        $("#NetGameScoreShowNeed").val("");
        $("#IsVisitorNeed").val("");
        $("#newNickName").val("");
        $("#addWhiteNum").val("");
        $("#addBlackNum").val("");
        $("#newNickName").val("");

        if (languageNow==0){
            $("#NickNameShow").val("暱稱: "+row.NickName);
            $("#useridShow").val("ID: "+row.UserId);
            $("#useridNeed").val(row.UserId);
            $("#totalCoinShow").val("總金幣: "+(row.totalCoin/exRate).toFixed(decimal));
            $("#NetGameScoreShow").val("輸贏情况: "+(row.NetGameScore/exRate).toFixed(decimal));

            var status = "状态: ";
            if(row.Level == 5){
                status += "代理商";
                $("#userIdChange").attr("disabled",true);
                $("#sendNo").removeClass("hide");
                $("#send").addClass("hide");
            }else if(row.Level == 0) {
                status += "普通";
                $("#userIdChange").attr("disabled",false);
                $("#sendNo").addClass("hide");
                $("#send").removeClass("hide");
            }
            if(row.Nullity == 0){
                status += "/正常";
            }else if(row.Nullity == 1){
                status += "/封号";
            }
            $("#status").val(status);
        }else if (languageNow == 1){
            $("#NickNameShow").val("Nick Name: "+row.NickName);
            $("#useridShow").val("User ID: "+row.UserId);
            $("#useridNeed").val(row.UserId);
            $("#totalCoinShow").val("Total Score: "+(row.totalCoin/exRate).toFixed(decimal));
            $("#NetGameScoreShow").val("Win/Loss: "+(row.NetGameScore/exRate).toFixed(decimal));

            var status = "Status: ";
            if(row.Level == 5){
                status += "Agent";
                $("#userIdChange").attr("disabled",true);
                $("#sendNo").removeClass("hide");
                $("#send").addClass("hide");
            }else if(row.Level == 0) {
                status += "Normal";
                $("#userIdChange").attr("disabled",false);
                $("#sendNo").addClass("hide");
                $("#send").removeClass("hide");
            }
            if(row.Nullity == 0){
                status += "/Normal";
            }else if(row.Nullity == 1){
                status += "/Banned";
            }
            $("#status").val(status);
        }
        $("#totalCoinShowNeed").val((row.totalCoin/exRate).toFixed(decimal));
        $("#NetGameScoreShowNeed").val((row.NetGameScore/exRate).toFixed(decimal));
        //if(row.IsVisitor == 0 ){
            $("#initializePass").removeClass("hide");
        //}else if(row.IsVisitor == 1){
            $("#initializePassBtn").addClass("show");
        //}
        $("#transferCoin").val("");
        $("#userIdChange").val("");
    },

    "click #managerN":function(e,value,row,index){
        $("#finishTime").val("");
        $("#useridNShow").val("");
        $("#NickNameNShow").val("");
        $("#AccountsShow").val("");
        $("#totalCoinNShow").val("");
        $("#NetGameScoreNShow").val("");
        $("#BuyScoreNShow").val("");
        $("#SellScoreNShow").val("");
        $("#InsureScoreNShow").val("");
        $("#RegisterDateNShow").val("");
        $("#LastLogonDateNShow").val("");
        $("#cProbability").val("");
        $("#cScore").val("");
        $("#userScoreN").val("");
        $("#AccountStatusN").val("");
        $("#UserStatusNeed").val("");
        $("#IsVisitorNeed").val("");
        $("#NetGameScoreShow2").val("");
        $("#nowStatus").val("");
        $("#NewPro").val("");
        $("#NewScore").val("");
        $("#blackCardNeed").val("");

        $("#useridNShow").val(row.UserId);
        $("#NickNameNShow").val(row.NickName);
        $("#AccountsShow").val(row.Accounts);
        $("#totalCoinNShow").val((row.totalCoin/exRate).toFixed(decimal));
        $("#NetGameScoreNShow").val((row.NetGameScore/exRate).toFixed(decimal));
        $("#BuyScoreNShow").val((row.BuyScore/exRate).toFixed(decimal));
        $("#SellScoreNShow").val((row.SellScore/exRate).toFixed(decimal));
        $("#userScoreN").val((row.Score/exRate).toFixed(decimal));
        $("#InsureScoreNShow").val((row.InsureScore/exRate).toFixed(decimal));
        $("#RegisterDateNShow").val(changeDateFormat(row.RegisterDate));
        $("#LastLogonDateNShow").val(changeDateFormat(row.LastLogonDate));
        $("#UserStatusNeed").val(row.UserStatus);
        $("#IsVisitorNeed").val(row.IsVisitor);
        $("#blackCardNeed").val(row.UserRight);
        $("#NewPro").val(row.NewPro);
        $("#NewScore").val((row.NewScore/exRate).toFixed(decimal));


        if(row.probability==0){
            $("#cProbability").val(0);
        }else {
            $("#cProbability").val(row.cProbability);
        }

        $("#cScore").val((row.cScore/exRate).toFixed(decimal));

        var AccountStatus = "";
        if (languageNow==0){
            if(row.UserStatus!=10 && row.IsVisitor==0){
                AccountStatus = "正式用戶";
            }else if(row.UserStatus == 10){
                AccountStatus = "至尊用戶";
            }

            $("#AccountStatusNNeed").val(row.Nullity);
            if(row.Nullity==0){
                AccountStatus += "/正常";
                $("#AccountStatusN").removeClass("text-red");
                $("#KillModify").html("封禁");
                $("#KillModify").removeClass("am-btn-success").addClass("am-btn-danger");
            }else {
                AccountStatus += "/封禁";
                $("#AccountStatusN").addClass("text-red");
                $("#KillModify").html("解封");
                $("#KillModify").removeClass("am-btn-danger").addClass("am-btn-success");
            }

            if(row.UserRight==0){
                $("#BlackCard").html("黑卡");
                $("#BlackCard").removeClass("am-btn-success").addClass("am-btn-danger");
            }else {
                $("#BlackCard").html("解卡");
                $("#BlackCard").removeClass("am-btn-danger").addClass("am-btn-success");
            }

            $("#TickUser").html("踢人");
        }else if (languageNow == 1){
            if(row.UserStatus!=10 && row.IsVisitor==0){
                AccountStatus = "Normal User";
            }else if(row.UserStatus == 10){
                AccountStatus = "Agent";
            }

            $("#AccountStatusNNeed").val(row.Nullity);
            if(row.Nullity==0){
                AccountStatus += "/Normal";
                $("#AccountStatusN").removeClass("text-red");
                $("#KillModify").html("Banned");
                $("#KillModify").removeClass("am-btn-success").addClass("am-btn-danger");
            }else {
                AccountStatus += "/Banned";
                $("#AccountStatusN").addClass("text-red");
                $("#KillModify").html("Unblock");
                $("#KillModify").removeClass("am-btn-danger").addClass("am-btn-success");
            }

            if(row.UserRight==0){
                $("#BlackCard").html("Test Account");
                $("#BlackCard").removeClass("am-btn-success").addClass("am-btn-danger");
            }else {
                $("#BlackCard").html("Formal Account");
                $("#BlackCard").removeClass("am-btn-danger").addClass("am-btn-success");
            }

            $("#TickUser").html("Kicked Out");
        }

        $("#AccountStatusN").val(AccountStatus);
        FinishControl(row.UserId);

        $.ajax({
            type: "post",
            url: ctx+ "/usergold/userScoreInfo/queryAssociation",
            dataType: "json",
            data:{userId:$("#useridNShow").val()},
            success: function(data){
                $("#NetGameScoreShow2").val((data.totalWinScore/exRate).toFixed(decimal));
                $("#TodayNetGameScore").val((data.userTodayNetScore/exRate).toFixed(decimal));
                $("#nowStatus").val(data.onlineStatus);
                userLogin(data.AssociationInfo)
            }
        });
    },
}

function userLogin(data) {
    var queryIn5 = TableInit5(data, languageNow);
    queryIn5.Init();
}


//提示消息
function clickautohide(i){
    var tip = "";
    switch(i){
        case 1:
            tip = prompt[0];
            break;
        case 2:
            tip = prompt[1];
            break;
        case 3:
            tip = prompt[2];
            break;
        case 4:
            tip = prompt[3];
            break;
        case 5:
            tip = prompt[4];
            break;
        case 6:
            tip = prompt[5];
            break;
        case 7:
            tip = prompt[6];
            break;
        case 8:
            tip = prompt[7];
            break;
        case 9:
            tip = prompt[8];
            break;
        case 10:
            tip = prompt[9];
            break;
        case 11:
            tip = prompt[10];
            break;
        case 12:
            tip = prompt[11];
            break;
        case 15:
            tip = prompt[12];
            break;
        case 16:
            tip = prompt[13];
            break;
        case 17:
            tip = prompt[14];
            break;
        case 18:
            tip = prompt[15];
            break;
        case 19:
            tip = prompt[16];
            break;
        case 20:
            tip = prompt[17];
            break;
    }
    ZENG.msgbox.show(tip, i, 3000);
}

//提交修改userid
$("#send").unbind().click(function () {
    //为空就设定当前id
    if($("#userIdChange").val() == null || $("#userIdChange").val() ==""){
        $("#userIdChange").val($("#useridNeed").val());
        changeId();
    }else{
        //判断为正整數
        var te= /^[1-9]+[0-9]*]*$/;
        if (!te.test($("#userIdChange").val())){
            clickautohide(1);
            return;
        }
        //查詢賬號是否存在
        $.ajax({
            type: "post",
            url: ctx+ "/usergold/userScoreInfo/checkUserId",
            data: {userid:$("#userIdChange").val()},
            dataType: "json",
            success: function(data){
                if(data.state == "success"){
                    changeId();
                    $('#myModal').modal('close');
                }else if(data.state == "failure"){
                    clickautohide(3);
                }
            },
            error:function () {
                clickautohide(6);
            }
        });
    }
});



$("#sendNo").unbind().click(function () {
    $.ajax({
        type: "post",
        url: ctx+ "/usergold/userScoreInfo/cancelUser",
        data: {userid:$("#useridNeed").val()},
        dataType: "json",
        success: function(data){
            if(data.state == "success"){
                $('#myModal').modal('close');
                clickautohide(9);
                var queryI = TableInit(languageNow);
                queryI.Init();
            }else if(data.state == "failure"){
                clickautohide(6);
            }
        },
        error:function () {
            clickautohide(6);
        }
    });
});

function changeId() {
    if($("#userIdChange").val().length>=10){
        clickautohide(6);
    }

    $.ajax({
        type: "post",
        url: ctx+ "/usergold/userScoreInfo/changeId",
        data: {userid:$("#useridNeed").val(),changeid:$("#userIdChange").val()},
        dataType: "json",
        success: function(data){
            if(data =='1'){
                clickautohide(4);
                $('#myModal').modal('close');
                var queryInf = TableInit(languageNow);
                queryInf.Init();
            }
        },
        error:function () {
            clickautohide(6);
        }
    });
}
//封号
$("#closedAccount").unbind().click(function () {
    $.ajax({
        type: "post",
        url: ctx+ "/usergold/userScoreInfo/kickUser",
        data: {userid:$("#useridNeed").val()},
        dataType: "json",
        success: function(data){
            if(data.state == "success") {
                clickautohide(5);
                var queryIn = TableInit(languageNow);
                queryIn.Init();
                $('#myModal').modal('close');
            }
        },
        error:function () {
            clickautohide(6);
        }
    });
});

$("#openAccount").unbind().click(function () {
    $.ajax({
        type: "post",
        url: ctx+ "/usergold/userScoreInfo/openUser",
        data: {userid:$("#useridNeed").val()},
        dataType: "json",
        success: function(data){
            clickautohide(8);
            $('#myModal').modal('close');
            var queryIn = TableInit(languageNow);
            queryIn.Init();
        },
        error:function () {
            clickautohide(6);
        }
    });
});

$("#TickUser").unbind().click(function () {
    $.ajax({
        type: "post",
        url: ctx + "/usergold/userScoreInfo/kickUser",
        data: {userid:$("#useridNShow").val(),tickB:"false"},
        dataType: "json",
        success: function (data) {
            if (data.state == "success") {
                clickautohide(17);
            }
        },
        error: function () {
            clickautohide(6);
        }
    });
});

function DateFormatNow(value) {
    if(value==0){
        return value;
    }
    return value +"%";
}

$("#setProbability").unbind().click(function () {
    //判断不为空
    if($("#setProbabilityNum").val() == null || $("#setProbabilityNum").val() ==""){
        $("#setProbabilityNum").focus();
        clickautohide(2);
        return;
    }
    if($("#setScoreNum").val() == null || $("#setScoreNum").val() ==""){
        $("#setScoreNum").focus();
        clickautohide(3);
        return;
    }

    //判断为整數
    var tePro= /^-?[0-9]\d*$/;
    if (!tePro.test($("#setProbabilityNum").val()) || $("#setProbabilityNum").val()>0){
        clickautohide(1);
        return;
    }

    //判断为整數
    var teScore= /^-?[0-9]\d*$/;
    if (!teScore.test($("#setScoreNum").val())){
        clickautohide(1);
        return;
    }

    $.ajax({
        type: "post",
        url: ctx+ "/usergold/userScoreInfo/setProbability",
        data: {cProbability:$("#setProbabilityNum").val(),UserId:$("#useridNeed").val(),ctrScore:$("#setScoreNum").val(),description:$("#setDescription").val(),totalCoinShowNeed:$("#totalCoinShowNeed").val(),NetGameScoreShowNeed:$("#NetGameScoreShowNeed").val(),NewUser:$("#typeUser").val()},
        dataType: "json",
        success: function(data){
            if(data.state == "success"){
                clickautohide(10);
                $('#myModal').modal('close');
                $("#cProbability").val($("#setProbabilityNum").val());
                $("#setProbabilityNum").val("");
                $("#setScoreNum").val("");
                $("#setDescription").val("");
                if($("#typeUser").val() == 1){
                    $("#cScore").val((data.CtrScore/exRate).toFixed(decimal));
                }else if($("#typeUser").val() == 0){
                    $("#NewScore").val((data.NewScore/exRate).toFixed(decimal))
                }
                var oTable = new TableInit(languageNow);
                oTable.Init();
            }
        },
        error:function () {
            clickautohide(6);
        }
    });
});

$("#setPro").unbind().click(function () {
    //判断不为空
    if($("#setNumPro").val() == null || $("#setNumPro").val() ==""){
        $("#setNumPro").focus();
        clickautohide(2);
        return;
    }

    //判断为整數
    var tePro= /^-?[0-9]\d*$/;
    if (!tePro.test($("#setNumPro").val())){
        clickautohide(1);
        return;
    }

    if($("#setNumPro").val() < -1000 || $("#setProbabilityNumN").val() > 1000){
        clickautohide(1);
        return;
    }


    $.ajax({
        type: "post",
        url: ctx+ "/usergold/userScoreInfo/setProbability",
        data: {cProbability:$("#setNumPro").val(),UserId:$("#useridNShow").val(),NewUser:$("#typeUser").val(),description:$("#setDescriptionPro").val()},
        dataType: "json",
        success: function(data){
            if(data.state == "success"){
                clickautohide(10);
                $('#myModalalPro').modal('close');
                $("#setNumPro").val("");
                $.ajax({
                    type: "post",
                    url: ctx+ "/usergold/userScoreInfo/queryControlInfo",
                    dataType: "json",
                    data:{UserId:$("#useridNShow").val()},
                    success: function(data){
                        controlInfo(data)
                    }
                });
            }
        },
        error:function () {
            clickautohide(6);
        }
    });
});

$("#setScore").unbind().click(function () {
    //判断不为空
    if($("#setNumScore").val() == null || $("#setNumScore").val() ==""){
        $("#setNumScore").focus();
        clickautohide(3);
        return;
    }

    //判断为大於零的小數
    var teNum= /^[+]?(([0-9]\d*[.]?)|(0.))(\d{0,2})?$/;
    if (!teNum.test($("#setNumScore").val())){
        clickautohide(18);
        $("#setNumScore").focus();
        return;
    }

    $.ajax({
        type: "post",
        url: ctx+ "/usergold/userScoreInfo/setProbability",
        data: {cProbability:"",ctrScore:$("#setNumScore").val(),UserId:$("#useridNShow").val(),NewUser:$("#typeUser").val(),description:$("#setDescriptionScore").val()},
        dataType: "json",
        success: function(data){
            if(data.state == "success"){
                clickautohide(10);
                $('#myModalalScore').modal('close');
                $("#setNumScore").val("");
                $.ajax({
                    type: "post",
                    url: ctx+ "/usergold/userScoreInfo/queryControlInfo",
                    dataType: "json",
                    data:{UserId:$("#useridNShow").val()},
                    success: function(data){
                        controlInfo(data)
                    }
                });
            }
        },
        error:function () {
            clickautohide(6);
        }
    });
});


$("#initializePass").click(function () {
    zeroModal.confirm({
        content: '確定初始化密碼嗎？',
        contentDetail: '提交後將重置用戶密碼為初始密碼。',
        okFn: function() {
            $.ajax({
                type: "get",
                url: ctx+ "/usergold/userScoreInfo/changePassToDefault",
                data: {userId:$("#useridNeed").val()},
                dataType: "json",
                success: function(data){
                    clickautohide(10);
                    $('#myModal').modal('close');
                }
            });
        },
        cancelFn: function() {
        }
    });
});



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

        return date.getFullYear() + "-" + month + "-" + currentDate + " " + hours + ":" + minutes + ":" + seconds;
    }
}

function changeDateFormat2(cellval) {
    var date = cellval*1000;
    var dateVal = date + "";
    if (cellval != null) {
        var date = new Date(parseInt(dateVal.replace("/Date(", "").replace(")/", ""), 10));
        var month = date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1;
        var currentDate = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
        var hours = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
        var minutes = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
        var seconds = date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
        return date.getFullYear() + "-" + month + "-" + currentDate + " " + hours + ":" + minutes + ":" + seconds;
    }
}

var TableInit = function (language) {
    //0繁体中文,1英语
    var title=[];
    if (language == 0){
        $("#initializePass").html("初始化用戶银行密碼");
        $("#newNickName").attr("placeholder","輸入暱稱");
        $("#modifyNickName").html("修改暱稱");
        $("#setDescription").html("點控理由");
        $("#setProbabilityNum").attr("placeholder","輸入作弊率(整數)");
        $("#setScoreNum").attr("placeholder","輸入作弊分(正值)");
        $("#setProbability").html("設置");
        $("#setDescriptionPro").html("點控理由");
        $("#setNumPro").html("輸入修改數值(-1000-1000)");
        $("#setPro").html("修改");
        $("#setDescriptionScore").html("點控理由");
        $("#setNumScore").html("輸入修改數值(整數)");
        $("#setScore").html("修改");
        $("#ConModify").html("點控記錄");
        // $("#KillModify").html("封禁/解封");
        $("#TransModify").html("轉賬記錄");
        $("#begindate").html("搜索日期");

        $("#setDescriptionN").attr("placeholder","點控理由");
        $("#setProbabilityNumN").attr("placeholder","輸入作弊率(整數)");
        $("#setScoreNumN").attr("placeholder","最多保留两位小数");
        $("#setProbabilityN").html("設置");
        $("#ProModify").html("修改作弊率");

        $("#closedAccount").html("封号");
        $("#query").html("查詢");
        $("#reset").html("重置");
        $("#managerall").html("批&nbsp;量&nbsp;管&nbsp;理");
        $("#CoinModify").html("金幣變動記錄");

        $("#BlackCard").html("黑卡/解卡");

        $("#QueryTransInfo").html("查詢");
        $("#setProbabilityN").html("設置");
        $("#BlackCardConfirm").html("設置");
        $("#AssociationQuery").html("關聯用戶");
        $("#userid").attr("placeholder","玩家ID");
        $("#NickName").attr("placeholder","玩家暱稱");
        $("#username").attr("placeholder","賬號");
        $("#registerDateBegin").attr("placeholder","註冊日期");
        $("#registerDateEnd").attr("placeholder","註冊日期");

        $(".EN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis")
        })
        title= ['選擇','序號','玩家ID','玩家暱稱','玩家賬號','玩家電話','玩家IP','註冊機器碼','最後登錄機器碼','總金幣', '攜帶金幣','總輸贏','作弊分數','作弊率','新手作弊分數','新手作弊率','上分','下分','賬號狀態','最後登錄時間',
            '註冊時間','备注','操作']
    }else if(language == 1){
        $("#initializePass").html("Initialize User Login Password");
        $("#newNickName").attr("placeholder","Enter Nickname");
        $("#modifyNickName").html("Modify Nick Name");
        $("#setDescription").html("Cheat Reason");
        $("#setProbabilityNum").attr("placeholder","Enter Cheat Rate(Integer)");
        $("#setScoreNum").attr("placeholder","Enter Cheat Score(Positive Number)");
        $("#setProbability").html("Setting");
        $("#setDescriptionPro").html("Cheating Reson");
        $("#setDescriptionN").attr("placeholder","Cheat Reason");
        $("#setProbabilityNumN").attr("placeholder","Enter Cheat Rate(Integer)");
        $("#setScoreNumN").attr("placeholder","Two decimal places at most");
        $("#setProbabilityN").html("Setting");
        $("#setNumPro").html("Enter Cheat Rate(-1000-1000)");
        $("#setPro").html("Modify");
        $("#setDescriptionScore").html("Cheating Reson");
        $("#setNumScore").html("Enter Cheat Score(Positive Number)");
        $("#setScore").html("Modify");
        $("#ProModify").html("Modify Cheating Rate");
        $("#ConModify").html("Cheating Record");
        // $("#KillModify").html("Banned/unblocked");
        $("#TransModify").html("Transfer Record");
        $("#begindate").html("Search Date");

        $("#closedAccount").html("Block Account");
        $("#query").html("Inquire");
        $("#reset").html("Reset");
        $("#managerall").html("Batch Management");
        $("#CoinModify").html("Score Change Record");
        $("#BlackCard").html("Test/Formal Account");
        $("#QueryTransInfo").html("Inquire");
        $("#setProbabilityN").html("Set");
        $("#BlackCardConfirm").html("Set");
        $("#AssociationQuery").html("Associated User");
        $("#userid").attr("placeholder","User ID");
        $("#NickName").attr("placeholder","Nick Name");
        $("#username").attr("placeholder","Account");
        $("#registerDateBegin").attr("placeholder","Register Date");
        $("#registerDateEnd").attr("placeholder","Register Date");

        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })
        title= ['Select','Number','User ID','Nick Name', 'Accounts','User Moblie','IP','Register Mobile','LastLogon Machine',
            'Total Coin','Carrying Gold','Total Win/Loss','Cheating Score','Cheating Rate','Novice Cheating Score','Novice Cheating Rate',
            'Deposit','Withdrawal','Account Status','Last Login Time','Register Date','Description','Operating']
    }
    var oTableInit = new Object(title);
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/usergold/userScoreInfo/getUserInfo',         //請求后台的URL（*）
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
            pageSize: 25,                       //每页的记录行數（*）
            pageList: [25, 50, 100, 1000],        //可供選擇的每页的行數（*）
            search: false,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            strictSearch: true,
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            height: 640,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "userid",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            rowStyle: function (row, index) {
                var style = "";
                if(row.Nullity==1){
                    style='danger';
                }else if(row.IsVisitor == 0){
                    style='success';
                }
                return { classes: style }
            },
            columns: [{
                field:"選擇",
                checkbox: true,
                title: title[0],
                class:"tablebody",
                align:"center",
                valign:"middle"
            }, {
                field: 'number',
                title: title[1],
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
                title: title[2],
                align: 'center'
            }, {
                field: 'NickName',
                title: title[3],
                align: 'center',
                events:operateEvents,
                formatter:aFormatter
            }, {
                field: 'Accounts',
                title: title[4],
                align: 'center'
            },{
                field: 'Mobile',
                title: title[5],
                align: 'center'
            } ,{
                field: 'LastLogonIp',
                title: title[6],
                align: 'center'
            } , {
                field: 'RegisterMachine',
                title: title[7],
                align: 'center'
            } ,{
                field: 'LastLogonMachine',
                title: title[8],
                align: 'center'
            } ,{
                field: 'totalCoin',
                title: title[9],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle:{
                    css:{"color":"#8756d6"}
                }
            }, {
                field: 'Score',
                title:title[10],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle:{
                    css:{"color":"#bd0000"}
                }
            }, {
                field: 'NetGameScore',
                title: title[11],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle :function (value, row, index) {
                    if(value >=0){
                        return {
                            css:{"color":"#28a200"}
                        }
                    }else if(value < 0){
                        return {
                            css:{"color":"#7500b3"}
                        }
                    }
                },
            },{
                field: 'Level',
                title: '等級',
                align: 'center',
                sortable : true
            },{
                field: 'cScore',
                title: title[12],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
            },{
                field: 'cProbability',
                title: title[13],
                align: 'center',
            },{
                field: 'NewScore',
                title: title[14],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
            },{
                field: 'NewPro',
                title: title[15],
                align: 'center',
            },{
                field: 'BuyScore',
                title: title[16],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle:{
                    css:{"color":"#8756d6"}
                }
            },{
                field: 'SellScore',
                title:title[17],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle:{
                    css:{"color":"#bd0000"}
                }
            },{
                field: 'Nullity',
                title: title[18],
                align: 'center'
            },{
                field: 'LastLogonDate',
                title: title[19],
                sortable : true,
                align: 'center',
                formatter: function (value, row, index) {
                    return changeDateFormat(value)
                }
            },{
                field: 'RegisterDate',
                title: title[20],
                sortable : true,
                align: 'center',
                formatter: function (value, row, index) {
                    return changeDateFormat(value)
                }
            },{
                field: 'Description',
                title: title[21],
                align: 'center',

            },
//                 {
//                 field: 'button',
//                 title: title[22],
//                 align: 'center',
//                 events:operateEvents,
//                 formatter:AddFunctionAltyButton
//             },
            ]
        });
        $('#maintable').bootstrapTable('hideColumn', 'Level');
        $('#maintable').bootstrapTable('hideColumn', 'Nullity');
        // $('#maintable').bootstrapTable('hideColumn', 'IsVisitor');
    };

    //得到查詢的参數
    oTableInit.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            PageSize: params.limit,   //页面大小
            PageIndex: params.offset,  //页码
            userid:$("#userid").val(),
            NickName:$("#NickName").val(),
            sortOrder: params.order,//排序
            sortName:params.sort,//排序字段
            registerDateBegin:$("#registerDateBegin").val(),
            registerDateEnd:$("#registerDateEnd").val(),
            isCustomer:$("#isCustomer option:selected").val(),
            userName:$("#username").val()

        };
        return temp;
    };
    return oTableInit;
};

function changeNumDateFormat(value) {
    var text = value + "";
    var re=/(?=(?!\b)(\d{3})+$)/g; //分割數字 1,000
    text = text.replace(re,",");
    return text;
}

//超链接弹框
function aFormatter(value,row,index) {
    return[
        '<a id="managerN"  data-am-modal="{target: \'#myModalN\', closeViaDimmer: 0}" type="button" >'+value+'</a>'
    ].join("")
}
//點控記錄修改弹出框
function proFormatter(value,row,index) {
    return[
        '<a id="managerPro"  data-am-modal="{target: \'#myModalalPro\', closeViaDimmer: 0}" type="button" >'+changeNumDateFormat(value)+'</a>'
    ].join("")
}


function scoreFormatter(value,row,index) {
    return[
        '<a id="managerScore"  data-am-modal="{target: \'#myModalalScore\', closeViaDimmer: 0}" type="button" >'+(Number(value)/Number(exRate)).toFixed(decimal)+'</a>'
    ].join("")
}



function FinishControl(userId){
    $.ajax({
        type: "post",
        url: ctx+ "/usergold/userScoreInfo/queryFinishControl",
        dataType: "json",
        data:{userId:userId},
        success: function(data){
            if(0 == data.finishTime){
                $("#finishTime").val(data.finishTime);
            }else {
                $("#finishTime").val(changeDateFormat2(data.finishTime));
            }
        }
    });
}



$("#AssociationQuery").click(function () {
    var $btn = $(this)
    $btn.button('loading');
    setTimeout(function(){
        $btn.button('reset');
    }, 5000);
});

$("#CoinModify").unbind().click(function () {
    $('#myModa2').modal('toggle');
    $("[name='userName']").html("");
    if (languageNow == 0){
        $("[name='userName']").html("玩家Id: "+ $("#useridNShow").val()+ ", 玩家暱稱: " + $("#NickNameNShow").val());
    }else if (languageNow == 1){
        $("[name='userName']").html("User ID: "+ $("#useridNShow").val()+ ", Nick Name: " + $("#NickNameNShow").val());
    }

    $.ajax({
        type: "post",
        url: ctx+ "/usergold/userScoreInfo/queryUserHouseWinLose",
        dataType: "json",
        data:{userId:$("#useridNShow").val(),date:$("#begindate").val()},
        success: function(data){
            var html;
            for(var i=0; i<data.length; i++){
                html += "<tr>" +
                    "      <td>"+data[i].labelName+"</td>" +
                    "      <td>"+changeNumDateFormat(data[i].userInHouseScore)+"</td>" +
                    "    </tr>"
            }
            $("#HouseWinLose").empty().append(html);
        }
    });
    var oTable1 = new TableInit1(languageNow);
    oTable1.Init();
});

//金幣變動
var TableInit1 = function (language) {
    var title=[];
    if (language == 0){
        $(".EN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis")
        })
        title= ['時間','類型','位置','變化前金幣','變化後金幣','變動金幣']
    }else if(language == 1){
        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })
        title= ['Time','Type','Location','Start Score','End Score','Changes Score']
    }
    var oTableInit1 = new Object(title);
    //初始化Table
    oTableInit1.Init = function () {
        $('#TransInfo').bootstrapTable('destroy');
        $('#TransInfo').bootstrapTable({
            url:ctx+ '/usergold/userScoreInfo/queryScoreChangeInfo',         //請求后台的URL（*）
            method: 'get',                      //請求方式（*）
            toolbar: '#toolbar',                //工具按钮用哪个容器
            striped: true,                      //是否显示行间隔色
            cache: false,                       //是否使用缓存，默认为true，所以一般情况下需要設置一下这个属性（*）
            pagination: true,                   //是否显示分页（*）
            sortable: true,                     //是否启用排序
            sortOrder: "asc",                   //排序方式
            queryParams: oTableInit1.queryParams,//传递参數（*）
            sidePagination: "client",           //分页方式：client客户端分页，server服务端分页（*）
            pageNumber:1,                       //初始化加载第一页，默认第一页
            pageSize: 10,                       //每页的记录行數（*）
            pageList: [10, 25, 50, 100, 1000],        //可供選擇的每页的行數（*）
            search: true,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            height: 550,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "userid",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表

            columns: [{
                field: 'InsertTime',
                title: title[0],
                align: 'center',
                sortable : true
            }, {
                field: 'type',
                title: title[1],
                align: 'center',
                sortable : true
            }, {
                field: 'location',
                title: title[2],
                align: 'center',
                sortable : true
            }, {
                field: 'StartScore',
                title: title[3],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
            }, {
                field: 'endScore',
                title: title[4],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
            }, {
                field: 'changeScore',
                title: title[5],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle :function (value, row, index) {
                    if(value >=0){
                        return {
                            css:{"color":"#28a200"}
                        }
                    }else if(value < 0){
                        return {
                            css:{"color":"#7500b3"}
                        }
                    }
                },
            }]
        });
        // $('#maintable').bootstrapTable('hideColumn', 'UserStatus');
    };

    //得到查詢的参數
    oTableInit1.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            userId:$("#useridNShow").val(),
            queryDate:$("#begindate").val()
        };
        return temp;
    };
    return oTableInit1;
};

$("#QueryTransInfo").unbind().click(function () {
    var $btn = $(this)
    $btn.button('loading');
    var queryInfo1 = TableInit1(languageNow);
    queryInfo1.Init();
    $btn.button('reset');

    $.ajax({
        type: "post",
        url: ctx+ "/usergold/userScoreInfo/queryUserHouseWinLose",
        dataType: "json",
        data:{userId:$("#useridNShow").val(),date:$("#begindate").val()},
        success: function(data){
            var html;
            for(var i=0; i<data.length; i++){
                html += "<tr>" +
                    "      <td>"+data[i].labelName+"</td>" +
                    "      <td>"+changeNumDateFormat(data[i].userInHouseScore)+"</td>" +
                    "    </tr>"
            }
            $("#HouseWinLose").empty().append(html);
        }
    });
});


$("#KillModify").unbind().click(function () {
    if($("#AccountStatusNNeed").val() == 0){
        $.ajax({
            type: "post",
            url: ctx+ "/usergold/userScoreInfo/kickUser",
            data: {userid:$("#useridNShow").val()},
            dataType: "json",
            success: function(data){
                if(data.state == "success") {
                    clickautohide(5);
                    var queryIn = TableInit(languageNow);
                    queryIn.Init();
                    var AccountStatusNow = "";
                    if(languageNow == 0){
                        if($("#UserStatusNeed").val() != 10 &&  $("#IsVisitorNeed").val() == 0){
                            AccountStatusNow = "正式用戶";
                        }else if($("#UserStatusNeed").val() == 10){
                            AccountStatusNow = "代理";
                        }
                        $("#AccountStatusN").addClass("text-red");
                        $("#AccountStatusN").val(AccountStatusNow + "/封禁");
                        $("#KillModify").html("解封");
                    }else if (languageNow == 1){
                        if($("#UserStatusNeed").val() != 10 &&  $("#IsVisitorNeed").val() == 0){
                            AccountStatusNow = "Normal User";
                        }else if($("#UserStatusNeed").val() == 10){
                            AccountStatusNow = "Agent";
                        }
                        $("#AccountStatusN").addClass("text-red");
                        $("#AccountStatusN").val(AccountStatusNow + "/Banned");
                        $("#KillModify").html("Unblock");
                    }

                    $("#KillModify").removeClass("am-btn-danger").addClass("am-btn-success");
                    $("#AccountStatusNNeed").val("1");
                }
            },
            error:function () {
                clickautohide(6);
            }
        });
    }else if($("#AccountStatusNNeed").val() == 1){
        $.ajax({
            type: "post",
            url: ctx+ "/usergold/userScoreInfo/openUser",
            data: {userid:$("#useridNShow").val()},
            dataType: "json",
            success: function(data){
                clickautohide(8);
                var queryIn = TableInit(languageNow);
                queryIn.Init();
                var AccountStatusNow = "";
                if(languageNow == 0){
                    if($("#UserStatusNeed").val() != 10 &&  $("#IsVisitorNeed").val() == 0){
                        AccountStatusNow = "正式用戶";
                    }else if($("#UserStatusNeed").val() == 10){
                        AccountStatusNow = "代理";
                    }
                    $("#AccountStatusN").removeClass("text-red");
                    $("#AccountStatusN").val(AccountStatusNow + "/正常");
                    $("#KillModify").html("封禁");
                }else  if(languageNow == 1){
                    if($("#UserStatusNeed").val() != 10 &&  $("#IsVisitorNeed").val() == 0){
                        AccountStatusNow = "Normal User";
                    }else if($("#UserStatusNeed").val() == 10){
                        AccountStatusNow = "Agent";
                    }
                    $("#AccountStatusN").removeClass("text-red");
                    $("#AccountStatusN").val(AccountStatusNow + "/Normal");
                    $("#KillModify").html("Banned");
                }

                $("#KillModify").removeClass("am-btn-success").addClass("am-btn-danger");
                $("#AccountStatusNNeed").val("0")
            },
            error:function () {
                clickautohide(6);
            }
        });
    }
});

//黑卡
$("#BlackCard").unbind().click(function () {
    if($("#blackCardNeed").val() == 0){
        if($("#userScoreN").val() != 0){
            clickautohide(12);
            return
        }
        $('#myModa7').modal('toggle');
    }else if($("#blackCardNeed").val() == 1){
        $.ajax({
            type: "post",
            url: ctx+ "/usergold/userScoreInfo/cancelBlackCard",
            data: {userid:$("#useridNShow").val()},
            dataType: "json",
            success: function(data){
                clickautohide(10);
                if (languageNow == 0){
                    $("#BlackCard").html("黑卡");
                }else if (languageNow == 1){
                    $("#BlackCard").html("Test Account");
                }

                $("#BlackCard").removeClass("am-btn-success").addClass("am-btn-danger");
                $("#blackCardNeed").val("0")
            },
            error:function () {
                clickautohide(11);
            }
        });
    }
});
$("#BlackCardConfirm").unbind().click(function () {
    $.ajax({
        type: "post",
        url: ctx + "/usergold/userScoreInfo/blackCard",
        data: {userid: $("#useridNShow").val(), blackCardScore: $("#setBlackCardScore").val()},
        dataType: "json",
        success: function (data) {
            if (data.state == "success") {
                clickautohide(10);
                if (languageNow == 0){
                    $("#BlackCard").html("解卡");
                }else if (languageNow == 1){
                    $("#BlackCard").html("Formal Account");
                }
                $("#BlackCard").removeClass("am-btn-danger").addClass("am-btn-success");
                $("#blackCardNeed").val("1");
            }
        },
        error: function () {
            clickautohide(11);
        }
    });
});


//轉賬記錄
var TableInit2 = function (language) {
    var title=[];
    if (language == 0){
        $(".EN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis")
        })
        title= ['轉賬人ID','轉賬人攜帶金幣','被轉人ID','被轉人攜帶金幣','變動金額','操作日期','轉賬類型','備註']
    }else if(language == 1){
        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })
        title= ['Transferor ID','Transferor Carrying Score','Transferee ID','Transferee Carrying Score','Changes Score','Date','Type','Note']
    }
    var oTableInit2 = new Object(title);
    //初始化Table
    oTableInit2.Init = function () {
        $('#TransInfoTo').bootstrapTable('destroy');
        $('#TransInfoTo').bootstrapTable({
            url:ctx+ '/usergold/userScoreInfo/getTransferCoin',         //請求后台的URL（*）
            method: 'get',                      //請求方式（*）
            toolbar: '#toolbar',                //工具按钮用哪个容器
            striped: true,                      //是否显示行间隔色
            cache: false,                       //是否使用缓存，默认为true，所以一般情况下需要設置一下这个属性（*）
            pagination: true,                   //是否显示分页（*）
            sortable: true,                     //是否启用排序
            sortOrder: "asc",                   //排序方式
            queryParams: oTableInit2.queryParams,//传递参數（*）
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
            height: 505,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "userid",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [ {
                field: 'sourceUserId',
                title: title[0],
                align: "center",
                cellStyle :function (value, row, index) {
                    if(value == $("#useridNShow").val()){
                        return {
                            css:{"color":"#28a200","font-size":"18px"}
                        }
                    }else {
                        return {
                            css:{"color":"#7500b3","font-size":"18px"}
                        }
                    }
                },
            }, {
                field: 'sourceGold',
                title: title[1],
                align: "center",
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            }, {
                field: 'targetUserId',
                title: title[2],
                align: "center",
                cellStyle :function (value, row, index) {
                    if(value == $("#useridNShow").val()){
                        return {
                            css:{"color":"#28a200","font-size":"18px"}
                        }
                    }else {
                        return {
                            css:{"color":"#7500b3","font-size":"18px"}
                        }
                    }
                },
            }, {
                field: 'targetGold',
                title: title[3],
                sortable : true,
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
                    return {
                        css:{"color":"#bd0000","font-size":"18px"}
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
                title: title[6],
                align: "center",
                cellStyle:{
                    css:{"color":"blue"}
                }
            },{
                field: 'remark',
                title: title[7],
                align: "center"
            }]
        });
    };

    //得到查詢的参數
    oTableInit2.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            PageSize: params.limit,   //页面大小
            PageIndex: params.offset,  //页码
            userId:$("#useridNShow").val(),
            sortOrder: params.order,//排序
            sortName:params.sort//排序字段
        };
        return temp;
    };
    return oTableInit2;
};

$("#TransModify").unbind().click(function () {
    $('#myModa3').modal('toggle');
    $("[name='userName']").html("");
    if(languageNow == 0){
        $("[name='userName']").html("玩家Id: "+ $("#useridNShow").val()+ ", 玩家暱稱: " + $("#NickNameNShow").val());
    }else if(languageNow == 1){
        $("[name='userName']").html("User ID: "+ $("#useridNShow").val()+ ", Nick Name: " + $("#NickNameNShow").val());
    }

    var queryIn2 = TableInit2(languageNow);
    queryIn2.Init();
});

//設置作弊率
$("#ProModify").unbind().click(function () {
    $('#myModa4').modal('toggle');
    $("#setDescription").val("");
    $("#setProbabilityNum").val("");
    $("#setScoreNum").val("");
    $("[name='userName']").html("");
    if(languageNow == 0){
        $("[name='userName']").html("玩家Id: "+ $("#useridNShow").val()+ ", 玩家暱稱: " + $("#NickNameNShow").val());
    }else if(languageNow == 1){
        $("[name='userName']").html("User ID: "+ $("#useridNShow").val()+ ", Nick Name: " + $("#NickNameNShow").val());
    }
});

$("#setProbabilityN").unbind().click(function () {
    //判断不为空
    if($("#setProbabilityNumN").val() == null || $("#setProbabilityNumN").val() ==""){
        $("#setProbabilityNumN").focus();
        clickautohide(2);
        return;
    }
    if($("#setScoreNumN").val() == null || $("#setScoreNumN").val() ==""){
        $("#setScoreNumN").focus();
        clickautohide(3);
        return;
    }

    //判断为整數
    var tePro= /^-?[0-9]\d*$/;
    if (!tePro.test($("#setProbabilityNumN").val())){
        clickautohide(1);
        return;
    }

    if($("#setProbabilityNumN").val() < -1000 || $("#setProbabilityNumN").val() > 0){
        clickautohide(1);
        return;
    }

    //判断为大於零的小數
    var teScore= /^[+]?(([0-9]\d*[.]?)|(0.))(\d{0,2})?$/;
    if (!teScore.test($("#setScoreNumN").val())){
        clickautohide(18);
        $("#setScoreNumN").focus();
        return;
    }



    $.ajax({
        type: "post",
        url: ctx+ "/usergold/userScoreInfo/setProbability",
        data: {cProbability:$("#setProbabilityNumN").val(),UserId:$("#useridNShow").val(),ctrScore:$("#setScoreNumN").val(),description:$("#setDescriptionN").val(),totalCoinShowNeed:$("#totalCoinNShow").val(),NetGameScoreShowNeed:$("#NetGameScoreNShow").val(),NewUser:"1"},
        dataType: "json",
        success: function(data){
            if(data.state == "success"){
                clickautohide(10);
                $("#cProbability").val($("#setProbabilityNumN").val());
                if($("#typeUser").val() == 1){
                    $("#cScore").val((data.CtrScore/exRate).toFixed(decimal));
                }else if($("#typeUser").val() == 0){
                    $("#NewScore").val((data.NewScore/exRate).toFixed(decimal))
                }
                $('#myModa4').modal('close');
                $("#setProbabilityNumN").val("");
                $("#setScoreNumN").val("");
                $("#setDescriptionN").val("");
                var oTable = new TableInit(languageNow);
                oTable.Init();

            }
        },
        error:function () {
            clickautohide(6);
        }
    });
});

//點控記錄,进行中點控
var TableInit3 = function (data,language) {
    var title=[];
    if (language == 0){
        $(".EN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis")
        })
        title= ['开始時間','作弊率','作弊初始值','剩餘作弊值','點控備註']
    }else if(language == 1){
        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })
        title= ['Start Date','Cheating Rate','Cheating Score','Residual Score','Note']
    }
    var oTableInit3 = new Object(title);
    //初始化Table
    oTableInit3.Init = function () {
        $('#ControlInfo').bootstrapTable('destroy');
        $('#ControlInfo').bootstrapTable({
            data:data,         //請求后台的URL（*）
            method: 'get',                      //請求方式（*）
            toolbar: '#toolbar',                //工具按钮用哪个容器
            striped: true,                      //是否显示行间隔色
            cache: false,                       //是否使用缓存，默认为true，所以一般情况下需要設置一下这个属性（*）
            pagination: true,                   //是否显示分页（*）
            sortable: true,                     //是否启用排序
            sortOrder: "asc",                   //排序方式
            queryParams: oTableInit3.queryParams,//传递参數（*）
            sidePagination: "client",           //分页方式：client客户端分页，server服务端分页（*）
            pageNumber:1,                       //初始化加载第一页，默认第一页
            pageSize: 10,                       //每页的记录行數（*）
            pageList: [10, 25, 50, 100, 1000],        //可供選擇的每页的行數（*）
            search: true,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            // height: 550,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "userid",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [{
                field: 'EnterTime',
                title: title[0],
                align: 'center',
                sortable : true,
                // formatter: function (value, row, index) {
                //     return changeDateFormat(value)
                // }
            }, {
                field: 'cProbability',
                title: title[1],
                align: 'center',
                sortable : true,
                events:operateEvents,
                formatter:proFormatter
            }, {
                field: 'ScoreFirst',
                title: title[2],
                align: 'center',
                sortable : true,
                events:operateEvents,
                formatter: scoreFormatter,
            }, {
                field: 'cScore',
                title: title[3],
                align: 'center',
                sortable : true,
                events:operateEvents,
                formatter: scoreFormatter,
            }, {
                field: 'Description',
                title: title[4],
                align: 'center',
                sortable : true,
            }]
        });
        $('#ControlInfo').bootstrapTable('hideColumn', 'userId');
    };

    //得到查詢的参數
    oTableInit3.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            UserId:$("#useridNShow").val()
        };
        return temp;
    };
    return oTableInit3;
};

//已完成點控
var TableInit4 = function (data,language) {
    var title=[];
    if (language == 0){
        $(".EN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis")
        })
        title= ['开始時間', '完成時間','作弊值','作弊率','玩家类型']
    }else if(language == 1){
        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })
        title= ['Start Date','Finish Time','Cheating Score','Cheating Rate','User Type']
    }
    var oTableInit4 = new Object(title);
    //初始化Table
    oTableInit4.Init = function () {
        $('#ControlFinish').bootstrapTable('destroy');
        $('#ControlFinish').bootstrapTable({
            data:data,         //請求后台的URL（*）
            method: 'get',                      //請求方式（*）
            toolbar: '#toolbar',                //工具按钮用哪个容器
            striped: true,                      //是否显示行间隔色
            cache: false,                       //是否使用缓存，默认为true，所以一般情况下需要設置一下这个属性（*）
            pagination: true,                   //是否显示分页（*）
            sortable: true,                     //是否启用排序
            sortOrder: "asc",                   //排序方式
            queryParams: oTableInit4.queryParams,//传递参數（*）
            sidePagination: "client",           //分页方式：client客户端分页，server服务端分页（*）
            pageNumber:1,                       //初始化加载第一页，默认第一页
            pageSize: 5,                       //每页的记录行數（*）
            pageList: [10, 25, 50, 100, 1000],        //可供選擇的每页的行數（*）
            search: true,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            height: 250,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "userid",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表

            columns: [{
                field: 'StartTime',
                title: title[0],
                align: 'center',
                sortable : true,
                // formatter: function (value, row, index) {
                //     return changeDateFormat2(value)
                // }
            }, {
                field: 'FinishTime',
                title:title[1],
                align: 'center',
                sortable : true,
            }, {
                field: 'StartScore',
                title: title[2],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
            }, {
                field: 'BlackOrWhite',
                title: title[3],
                align: 'center',
                sortable : true,
            }, {
                field: 'UserType',
                title: title[4],
                align: 'center',
            }]
        });
        $('#ControlFinish').bootstrapTable('hideColumn', 'userId');
    };

    //得到查詢的参數
    oTableInit4.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            UserId:$("#useridNShow").val()
        };
        return temp;
    };
    return oTableInit4;
};

//點控數据查詢
$("#ConModify").unbind().click(function () {
    $('#myModa5').modal('toggle');
    $("[name='userName']").html("");
    if (languageNow == 0){
        $("[name='userName']").html("玩家Id: "+ $("#useridNShow").val()+ ", 玩家暱稱: " + $("#NickNameNShow").val());
    }else if(languageNow == 1){
        $("[name='userName']").html("User ID: "+ $("#useridNShow").val()+ ", Nick Name: " + $("#NickNameNShow").val());
    }

    $.ajax({
        type: "post",
        url: ctx+ "/usergold/userScoreInfo/queryControlInfo",
        dataType: "json",
        data:{UserId:$("#useridNShow").val()},
        success: function(data){
            controlInfo(data);
        }
    });
});

function controlInfo(data) {
    var queryIn3 = TableInit3(data.controlInfo,languageNow);
    queryIn3.Init();

    var queryIn4 = TableInit4(data.controlFinish,languageNow);
    queryIn4.Init();
}

//關聯賬戶
var TableInit5 = function (data,language) {
    var title=[];
    if (language == 0){
        $(".EN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis")
        })
        title= ['玩家Id','玩家機器碼','登錄IP','註冊IP', '玩家總輸贏']
    }else if(language == 1){
        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })
        title= ['User ID','Machine Code','Login IP','Registered IP','User Net Win/Lose']
    }
    var oTableInit5 = new Object(title);
    //初始化Table
    oTableInit5.Init = function () {
        $('#correlationAccount').bootstrapTable('destroy');
        $('#correlationAccount').bootstrapTable({
            data:data,         //請求后台的URL（*）
            method: 'get',                      //請求方式（*）
            toolbar: '#toolbar',                //工具按钮用哪个容器
            striped: true,                      //是否显示行间隔色
            cache: false,                       //是否使用缓存，默认为true，所以一般情况下需要設置一下这个属性（*）
            pagination: true,                   //是否显示分页（*）
            sortable: true,                     //是否启用排序
            sortOrder: "asc",                   //排序方式
            queryParams: oTableInit5.queryParams,//传递参數（*）
            sidePagination: "client",           //分页方式：client客户端分页，server服务端分页（*）
            pageNumber:1,                       //初始化加载第一页，默认第一页
            pageSize: 10,                       //每页的记录行數（*）
            pageList: [10, 25, 50, 100, 1000],        //可供選擇的每页的行數（*）
            search: true,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            // height: 550,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "UserID",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [{
                field: 'UserID',
                title: title[0],
                align: 'center',
                sortable : true
            }, {
                field: 'RegisterMachine',
                title: title[1],
                align: 'center',
                sortable : true
            }, {
                field: 'LastLogonIP',
                title:title[2] ,
                align: 'center',
                sortable : true
            },{
                field: 'RegisterIP',
                title:title[3] ,
                align: 'center',
                sortable : true
            }, {
                field: 'WinGameScore',
                title:title[4],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            }]
        });
        $('#correlationAccount').bootstrapTable('hideColumn', 'userId');
    };

    //得到查詢的参數
    oTableInit5.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            userId:$("#useridNShow").val()
        };
        return temp;
    };
    return oTableInit5;
};

$("#AssociationQuery").unbind().click(function () {
    $('#myModa6').modal('toggle');
    $("[name='userName']").html("");
    if (languageNow == 0){
        $("[name='userName']").html("玩家Id: "+ $("#useridNShow").val()+ ", 玩家暱稱: " + $("#NickNameNShow").val());
    }else if(languageNow == 1){
        $("[name='userName']").html("User ID: "+ $("#useridNShow").val()+ ", Nick Name: " + $("#NickNameNShow").val());
    }
});



