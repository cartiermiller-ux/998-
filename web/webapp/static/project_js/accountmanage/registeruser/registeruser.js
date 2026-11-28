var chk_value =[];
var languageNow = 0;
var languageDate = 'zh-CN';
var exRate = 0;
var decimal = 0;
var prompt = [];
$(function () {
    $("#account").val("");
    $(".EN").each(function () {
        $(this).removeClass("language-dis").addClass("language-dis")
    })

    $(".CN").each(function () {
        $(this).removeClass("language-dis").addClass("language-dis")
    })

    $.ajax({
        type: "post",
        url: ctx+ "/registeruser/RegisterUser/language",
        dataType: "json",
        success: function(data){
            languageNow = data.language;
            exRate = data.exRate;
            decimal = data.decimal;
            if (languageNow == 0){
                languageDate = 'zh-CN';
                $(".EN").each(function () {
                    $(this).removeClass("language-dis").addClass("language-dis")
                })

                $(".CN").each(function () {
                    $(this).removeClass("language-dis")
                })
                $(".SelectEN").remove();
                $("#account").attr("placeholder","賬號查詢")
                $("#DateBegin3").attr("placeholder","開始日期")
                $("#DateEnd3").attr("placeholder","結束日期")
                $("#DateBegin5").attr("placeholder","開始日期")
                $("#DateEnd5").attr("placeholder","結束日期")
                $("#DateBegin55").attr("placeholder","開始日期")
                $("#DateEnd55").attr("placeholder","結束日期")
                $("#DateBegin7").attr("placeholder","開始日期")
                $("#DateEnd7").attr("placeholder","結束日期")
                $("#DateBegin8").attr("placeholder","開始日期")
                $("#DateEnd8").attr("placeholder","結束日期")
                $("#tranScore").attr("placeholder","上分為正,下分為負")
                $("#tranMemberScore").attr("placeholder","上分為正,下分為負")
                $("#presentScore").attr("placeholder","贈送分數")
                $("#bindAccount").attr("placeholder","請輸入賬號");

                prompt = ['賬號只能由數字組成!','密碼不能為空!','請輸入大於零的數字(最多保留兩位小數)!','名字不能為空!','封殺玩家賬號成功!','封殺玩家賬號失敗!','解凍玩家賬號成功!',
                    '操作成功!','操作失敗!','電話不能為空!','玩家正在遊戲中不能操作!','不能給自己轉賬!','玩家分數不足!','該賬號已存在!','該暱稱已存在!','分數大於代理攜帶分數!',
                    '請輸入數字(最多保留兩位小數)!','玩家不存在!','請選擇權限!','賬號不能為空!','未綁定代理','系統錯誤,請稍後再試!','賬號或暱稱已存在!']
            }else if(languageNow == 1){
                languageDate = 'en';
                $(".EN").each(function () {
                    $(this).removeClass("language-dis")
                })

                $(".CN").each(function () {
                    $(this).removeClass("language-dis").addClass("language-dis")
                })
                $(".SelectCN").remove();
                $("#account").attr("placeholder","Enter Account")
                $("#DateBegin3").attr("placeholder","Start Date")
                $("#DateEnd3").attr("placeholder","End Date")
                $("#DateBegin5").attr("placeholder","Start Date")
                $("#DateEnd5").attr("placeholder","End Date")
                $("#DateBegin55").attr("placeholder","Start Date")
                $("#DateEnd55").attr("placeholder","End Date")
                $("#DateBegin7").attr("placeholder","Start Date")
                $("#DateEnd7").attr("placeholder","End Date")
                $("#DateBegin8").attr("placeholder","Start Date")
                $("#DateEnd8").attr("placeholder","End Date")
                $("#tranScore").attr("placeholder","Deposit +, Withdrawal -")
                $("#tranMemberScore").attr("placeholder","Deposit +, Withdrawal -")
                $("#presentScore").attr("placeholder","Gift Score")
                $("#bindAccount").attr("placeholder","Enter Account");

                prompt = ['Accounts can only be composed of numbers!','Password can not be blank!','Please enter a number greater than zero (up to two decimal places)!','The name cannot be empty!','Block the player account successfully!','Block the player account failure!','Thaw the player account successfully!',
                    'Operation successful!','Operation failure!','The Mobile cannot be empty!','The player cannot operate in the game!','Can\'t transfer money to yourself!','Insufficient player score!','This account already exists!','This name already exists!','Score is greater than the agent carrying score!',
                    'Please enter the number (up to two decimal places)!','Please register first!','Please select permission!','Account can not be empty!','Unbound agent!','System error, please try again later','Account or Nickname already exists']
            }
            //1.初始化Table
            var oTable = new TableInit(data.language);
            oTable.Init();
            var oTable1 = new TableInit1(data.language);
            oTable1.Init();
            getUserScore(data.language);
        }
    });
});


function toPage() {
    var pageNum = $("#pageNum").val();
    if (pageNum) {
        $('#maintable').bootstrapTable('selectPage', parseInt(pageNum));
    }
};

function getUserScore(language) {
    $.ajax({
        type: "post",
        url: ctx+ "/registeruser/RegisterUser/getUserScore",
        dataType: "json",
        success: function(data){
            if (language == 0){
                $(".maxvalue").val('最大值:'+ (Number(data.UserScore)/Number(exRate)).toFixed(decimal));
            } else if (language == 1) {
                $(".maxvalue").val('maximum:'+ (Number(data.UserScore)/Number(exRate)).toFixed(decimal));
            }
        }
    });
}

$("#modifyPass").unbind().click(function () {
    $.ajax({
        type: "post",
        url: ctx+ "/registeruser/RegisterUser/modifyPassword",
        dataType: "json",
        data: {Account:$("#changeAccount").val()},
        success: function(data){
            if (data.status == "success"){
                clickautohide(10);
                $("#myModal6").modal({backdrop:true});
            } else {
                clickautohide(11);
            }
        },
        error:function () {
            clickautohide(11);
        }
    });
});

$("#confirmBind").unbind().click(function () {
    if ($("#bindAccount").val() == ""){
        clickautohide(24);
        return;
    }
    $.ajax({
        type: "post",
        url: ctx+ "/registeruser/RegisterUser/removeBind",
        dataType: "json",
        data: {bindType:$("#bindType option:selected").val(),Account:$("#bindAccount").val()},
        success: function(data){
            if(data.status == "noid"){
                clickautohide(22);
            }else if (data.status == "success"){
                clickautohide(10);
                $("#myModal9").modal({backdrop:true});
                $("#bindAccount").val("");
                var oTable1 = new TableInit1(languageNow);
                oTable1.Init();
            } else {
                clickautohide(11);
            }
        },
        error:function () {
            clickautohide(11);
        }
    });
});

$("#confirmPhone").unbind().click(function () {
    if ($("#phoneAccount").val() == ""){
        clickautohide(24);
        return;
    }
    $.ajax({
        type: "post",
        url: ctx+ "/registeruser/RegisterUser/removePhoneBind",
        dataType: "json",
        data: {Account:$("#phoneAccount").val()},
        success: function(data){
            if(data.status == "noid"){
                clickautohide(22);
            }else if (data.status == "success"){
                clickautohide(10);
                $("#myModal10").modal({backdrop:true});
                $("#phoneAccount").val("");
                var oTable1 = new TableInit1(languageNow);
                oTable1.Init();
            } else {
                clickautohide(11);
            }
        },
        error:function () {
            clickautohide(11);
        }
    });
});

$("#confirmPhone2").unbind().click(function () {
    if ($("#phoneNumAccount").val() == ""){
        clickautohide(24);
        return;
    }
    if ($("#phoneID").val() == ""){
        clickautohide(23);
        return;
    }
    $.ajax({
        type: "post",
        url: ctx+ "/registeruser/RegisterUser/addPhoneBind",
        dataType: "json",
        data: {Account:$("#phoneID").val(),PhoneNum:$("#phoneNumAccount").val()},
        success: function(data){
            if(data.status == "noid"){
                clickautohide(22);
            }else if (data.status == "success"){
                clickautohide(10);
                $("#myModal11").modal({backdrop:true});
                $("#phoneNumAccount").val("");
                $("#phoneID").val("");
                var oTable1 = new TableInit1(languageNow);
                oTable1.Init();
            } else {
                clickautohide(11);
            }
        },
        error:function () {
            clickautohide(11);
        }
    });
});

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
        case 7:
            tip = prompt[5];
            break;
        case 8:
            tip = prompt[6];
            break;
        case 10:
            tip = prompt[7];
            break;
        case 11:
            tip = prompt[8];
            break;
        case 12:
            tip = prompt[9];
            break;
        case 15:
            tip = prompt[10];
            break;
        case 16:
            tip = prompt[11];
            break;
        case 17:
            tip = prompt[12];
            break;
        case 18:
            tip = prompt[13];
            break;
        case 19:
            tip = prompt[14];
            break;
        case 20:
            tip = prompt[15];
            break;
        case 21:
            tip = prompt[16];
            break;
        case 22:
            tip = prompt[17];
            break;
        case 23:
            tip = prompt[18];
            break;
        case 24:
            tip = prompt[19];
            break;
        case 25:
            tip = prompt[20];
            break;
        case 26:
            tip = prompt[21];
            break;
        case 27:
            tip = prompt[22];
            break;
    }
    ZENG.msgbox.show(tip, i, 3000);
}


function DateFormatNow(value) {
    if(value==0){
        return value;
    }
    return value +"%";
}

$("#refreshmember").unbind().click(function () {
    var oTable = new TableInit(languageNow);
    oTable.Init();
});

$("#refreshuser").unbind().click(function () {
    var oTable1 = new TableInit1(languageNow);
    oTable1.Init();
});

$("#addmember").unbind().click(function () {
    rightChoose();
    $("#setMemberId").val("");
    $("#setPassWord").val("");
    $("#newMemberScore").val("");
    $("#userIdChangeNow").val("");
    $("#passwordMakeSure").val("");
    // $("#myModal").modal({backdrop:false});
});

$('#setMemberId').bind('input propertychange', function() {
    $.ajax({
        type: "post",
        url: ctx+ "/registeruser/RegisterUser/findUserName",
        data: {account:$("#setMemberId").val()},
        dataType: "json",
        success: function(data){
            if(!data){
                $("#memberName").val("");
            }else {
                $("#memberName").val(data.NickName);
            }
        },
        error:function () {
            $("#memberName").val("");
        }
    });
});

$('#setMemberId').bind('input propertychange', function() {
    $.ajax({
        type: "post",
        url: ctx+ "/registeruser/RegisterUser/checkUserRight",
        data: {account:$("#setMemberId").val()},
        dataType: "json",
        success: function(data){
            $("#userRight").val(data.UserRight);
        },
        error:function () {
            $("#userRight").val("");
        }
    });
});


$('#changeAccount').bind('input propertychange', function() {
    $("#changeAccountDesc").html("");
    $.ajax({
        type: "post",
        url: ctx+ "/registeruser/RegisterUser/findUserName",
        data: {account:$("#changeAccount").val()},
        dataType: "json",
        success: function(data){
            if(data != null){
                if (languageNow == 0){
                    $("#changeAccountDesc").html("***該賬號已存在***");
                }else if (languageNow == 1){
                    $("#changeAccountDesc").html("***The account already exists***");
                }
            }
        },
        error:function () {
            $("#changeAccountDesc").val("");
        }
    });
});

$('#changeName').bind('input propertychange', function() {
    $("#changeNameDesc").html("");
    $.ajax({
        type: "post",
        url: ctx+ "/registeruser/RegisterUser/checkNickName",
        data: {NickName:$("#changeName").val()},
        dataType: "json",
        success: function(data){
            if(data > 0){
                if (languageNow == 0){
                    $("#changeNameDesc").html("***該暱稱已存在***");
                }else if (languageNow == 1){
                    $("#changeNameDesc").html("***The name already exists***");
                }
            }
        },
        error:function () {
            $("#changeNameDesc").val("");
        }
    });
});

$('#changeMemberAccount').bind('input propertychange', function() {
    $("#memberAccountDesc").html("");
    $.ajax({
        type: "post",
        url: ctx+ "/registeruser/RegisterUser/findUserName",
        data: {account:$("#changeMemberAccount").val()},
        dataType: "json",
        success: function(data){
            if(data != null){
                if (languageNow == 0){
                    $("#memberAccountDesc").html("***該賬號已存在***");
                }else if (languageNow == 1){
                    $("#memberAccountDesc").html("***The account already exists***");
                }
            }
        },
        error:function () {
            $("#memberAccountDesc").val("");
        }
    });
});

$('#changeMemberName').bind('input propertychange', function() {
    $("#memberNameDesc").html("");
    $.ajax({
        type: "post",
        url: ctx+ "/registeruser/RegisterUser/checkNickName",
        data: {NickName:$("#changeMemberName").val()},
        dataType: "json",
        success: function(data){
            if(data > 0){
                if (languageNow == 0){
                    $("#memberNameDesc").html("***該暱稱已存在***");
                }else if (languageNow == 1){
                    $("#memberNameDesc").html("***The name already exists***");
                }
            }
        },
        error:function () {
            $("#memberNameDesc").val("");
        }
    });
});

$('#setUserName').bind('input propertychange', function() {
    $("#descName").html("");
    $.ajax({
        type: "post",
        url: ctx+ "/registeruser/RegisterUser/checkNickName",
        data: {NickName:$("#setUserName").val()},
        dataType: "json",
        success: function(data){
            if(data > 0){
                if (languageNow == 0){
                    $("#descName").html("***該暱稱已存在***");
                }else if (languageNow == 1){
                    $("#descName").html("***The name already exists***");
                }
            }
        },
        error:function () {
            $("#descName").val("");
        }
    });
});

$("#confirmMember").unbind().click(function () {
    chk_value = [];
    console.log(chk_value);
    //定义一个數组
    $('input[name="checkbox"]:checked').each(function(){//遍历每一个名字为interest的复选框，其中选中的执行函數
        chk_value.push($(this).val());//将选中的值添加到數组chk_value中
    });
    console.log(chk_value);
    if(!chk_value.length>0){
        clickautohide(23);
        return;
    };


    if($("#setMemberId").val() == "" || $("#setMemberId").val() == null || $("#memberName").val() == null || $("#memberName").val() == ""){
        clickautohide(22);
        return;
    };

    var memberScore = $("#newMemberScore").val().trim();
    var te= /^[+]?(([0-9]\d*[.]?)|(0.))(\d{0,2})?$/;
    if (memberScore != "") {
        if (!te.test(memberScore)){
            clickautohide(3);
            $("#newMemberScore").focus();
            return;
        }
    }

    var maxvalue = $(".maxvalue").val();
    var value = maxvalue.substring(maxvalue.indexOf(":")+1,maxvalue.length);
    if (Number(value) < Number($("#newMemberScore").val())){
        clickautohide(20);
        $("#newMemberScore").focus();
        return;
    }

    $.ajax({
        type: "post",
        url: ctx+ "/registeruser/RegisterUser/changeId",
        data: {account:$("#setMemberId").val(),PassWord:$("#setPassWord").val(),MemberScore:$("#newMemberScore").val(),chk_value:chk_value.join(";")},
        dataType: "json",
        success: function(data){
            if(data.num =='success'){
                clickautohide(10);
                $("#myModal").modal({backdrop:true});
                var queryInf = TableInit(languageNow);
                queryInf.Init();
                var queryInf1 = TableInit1(languageNow);
                queryInf1.Init();
                getUserScore(languageNow);
            }else {
                clickautohide(11);
            }
        },
        error:function () {
            clickautohide(11);
        }
    });
});

$("#registeruser").unbind().click(function () {
    var userId = $("#userId").val().trim();
    var userPass = $("#userpass").val().trim();
    var setUserScore = $("#setUserScore").val().trim();
    var setUserName = $("#setUserName").val().trim();
    var maxvalue = $(".maxvalue").val();
    var value = maxvalue.substring(maxvalue.indexOf(":")+1,maxvalue.length);
    if (userId == ""){
        clickautohide(1);
        $("#userId").focus();
        return;
    }
    var reg= /^\+?[0-9]\d*$/;
    if (!reg.test(userId)){
        clickautohide(1);
        $("#userId").focus();
        return;
    }
    if (userPass == ""){
        clickautohide(2);
        $("#userpass").focus();
        return;
    }
    var te= /^[+]?(([0-9]\d*[.]?)|(0.))(\d{0,2})?$/;
    if (setUserScore != ""){
        if (!te.test(setUserScore)){
            clickautohide(3);
            $("#setUserScore").focus();
            return;
        }
    } else {
        setUserScore = "0";
    }

    if (Number(value) < Number(setUserScore)){
        clickautohide(20);
        $("#setUserScore").focus();
        return;
    }
    if (setUserName == ""){
        clickautohide(4);
        $("#setUserName").focus();
        return;
    }
    if ($("#desc").html() != ""){
        clickautohide(18);
        $("#userId").focus();
        return;
    }
    if ($("#descName").html() != ""){
        clickautohide(19);
        $("#setUserName").focus();
        return;
    }

    $.ajax({
        type: "post",
        url: ctx+ "/registeruser/RegisterUser/setNewUser",
        data: {userId:userId,userPass:userPass,setUserScore:setUserScore,setUserName:setUserName,RowID:$("#rowID").val()},
        dataType: "json",
        success: function(data){
            if(data.state == "success") {
                $("#myModal1").modal({backdrop:true});
                clickautohide(10);
                var queryInf = TableInit1(languageNow);
                queryInf.Init();
                getUserScore(languageNow);
                $("#userId").val("");
                $("#userpass").val("");
                $("#setUserScore").val("");
                $("#setUserName").val("");
            }else {
                clickautohide(11);
            }
        },
        error:function () {
            clickautohide(11);
        }
    });
});


$("#userscore").unbind().click(function () {
    var oTable3 = new TableInit3();
    oTable3.Init();
    $.ajax({
        type: "post",
        url: ctx+ "/registeruser/RegisterUser/queryBindUserTotalWin",
        dataType: "json",
        success: function(data){
            if (languageNow == 0){
                $("#TotalNetGameScore").val("總赢钱:" + (Number(data.TotalNetGameScore)/Number(exRate)).toFixed(decimal));
            } else if (languageNow == 1){
                $("#TotalNetGameScore").val("Win Score:" + (Number(data.TotalNetGameScore)/Number(exRate)).toFixed(decimal));
            }
        }
    });
});

$("#query2").unbind().click(function () {
    var oTable2 = new TableInit2($("#accountNeed2").val());
    oTable2.Init();
    BindMemberTotalWin();
});

$("#query3").unbind().click(function () {
    var oTable3 = new TableInit3();
    oTable3.Init();
    BindUserTotalWin();
});

function BindMemberTotalWin(){
    $.ajax({
        type: "post",
        url: ctx+ "/registeruser/RegisterUser/queryBindMemberTotalWin",
        dataType: "json",
        success: function(data){
            if (languageNow == 0){
                $("#TotalNetGameScore2").val("總赢钱:" + (Number(data.TotalNetGameScore)/Number(exRate)).toFixed(decimal));
            } else if (languageNow == 1){
                $("#TotalNetGameScore2").val("Win Score:" + (Number(data.TotalNetGameScore)/Number(exRate)).toFixed(decimal));
            }
        }
    });
}

function BindUserTotalWin(){
    $.ajax({
        type: "post",
        url: ctx+ "/registeruser/RegisterUser/queryBindUserTotalWin",
        dataType: "json",
        data: {begindate:$("#DateBegin3").val(),enddate:$("#DateEnd3").val()},
        success: function(data){
            if (languageNow == 0){
                $("#TotalNetGameScore").val("總赢钱:" + (Number(data.TotalNetGameScore)/Number(exRate)).toFixed(decimal));
            } else if (languageNow == 1){
                $("#TotalNetGameScore").val("Win Score:" + (Number(data.TotalNetGameScore)/Number(exRate)).toFixed(decimal));
            }
        }
    });
}

$("#query5").unbind().click(function () {
    var oTable5 = new TableInit5($("#accountNeed").val());
    oTable5.Init();
});

$("#query55").unbind().click(function () {
    var oTable55 = new TableInit55($("#accountMemberNeed").val());
    oTable55.Init();
});

$("#query7").unbind().click(function () {
    var oTable7 = new TableInit7($("#accountEveryDayNeed").val());
    oTable7.Init();
});

$("#query8").unbind().click(function () {
    var oTable8 = new TableInit8($("#gameLogNeed").val());
    oTable8.Init();
});

$("#closeall").unbind().click(function () {
    $.ajax({
        type: "post",
        url: ctx+ "/registeruser/RegisterUser/kickUsers",
        dataType: "json",
        success: function(data){
            if(data.state == "success") {
                clickautohide(5);
                var queryIn = TableInit1(languageNow);
                queryIn.Init();
            }
        },
        error:function () {
            clickautohide(11);
        }
    });
});

$("#openall").unbind().click(function () {
    $.ajax({
        type: "post",
        url: ctx+ "/registeruser/RegisterUser/openUsers",
        dataType: "json",
        success: function(data){
            if(data.state == "success") {
                clickautohide(8);
                var queryIn = TableInit1(languageNow);
                queryIn.Init();
            }
        },
        error:function () {
            clickautohide(11);
        }
    });
});

$("#tranMemberScore").on('input propertychange',function(){
    var tranScore = $("#tranMemberScore").val();
    if (tranScore.indexOf("-") != -1){
        $("#presentMemberScore").attr("readonly","readonly");
        $("#presentMemberScore").val("0");
    }else {
        $("#presentMemberScore").removeAttr("readonly");
        $("#presentMemberScore").val("");
    }
});

$("#tranScore").on('input propertychange',function(){
    var tranScore = $("#tranScore").val();
    if (tranScore.indexOf("-") != -1){
        $("#presentScore").attr("readonly","readonly");
        $("#presentScore").val("0");
    }else {
        $("#presentScore").removeAttr("readonly");
        $("#presentScore").val("");
    }
});

//获取随机账号
$("#adduser").unbind().click(function () {
    $.ajax({
        type: "post",
        url: ctx+ "/registeruser/RegisterUser/createRandomAccount",
        dataType: "json",
        success: function(data){
            if (data == null){
                clickautohide(11);
            }else {
                $("#userId").val(data.RandomAccount);
                $("#rowID").val(data.RowID);
                $("#userpass").val("123456");
            }
        },
        error:function () {
            clickautohide(11);
        }
    });
});

$("#confirmScore").unbind().click(function () {
    var userAccount = $("#accountShow").html();
    var tranScore = $("#tranScore").val();
    var presentScore = $("#presentScore").val();
    var userScore = $("#nowScore").val();
    var maxvalue = $(".maxvalue").val();
    var value = maxvalue.substring(maxvalue.indexOf(":")+1,maxvalue.length);

    var te= /^[-|+]?(([0-9]\d*[.]?)|(0.))(\d{0,2})?$/;
    if (!te.test(tranScore)){
        clickautohide(21);
        $("#tranScore").focus();
        return;
    }

    if (presentScore == null || presentScore.trim() == ""){
        presentScore = 0;
    }else {
        var te= /^[+]?(([0-9]\d*[.]?)|(0.))(\d{0,2})?$/;
        if (!te.test(presentScore)){
            clickautohide(3);
            $("#presentScore").focus();
            return;
        }
    }

    if (Number(tranScore) < 0){
        presentScore = 0;
        if ((Number(userScore) + Number(tranScore)) < 0){
            clickautohide(17);
            $("#tranScore").focus();
            return;
        }
    }

    if (Number(value) < (Number(tranScore) + Number(presentScore))){
        clickautohide(20);
        $("#tranScore").focus();
        return;
    }
    $("#confirmScore").attr("disabled",true);
    $.ajax({
        type: "post",
        url: ctx+ "/registeruser/RegisterUser/transferCoinToUser",
        data: {userAccount:userAccount,tranScore:tranScore,MemberType:0,presentScore:presentScore},
        dataType: "json",
        success: function(data){
            if (Number(tranScore) < 0){//檢查下分是否成功
                setTimeout(funcName,2000);
                function funcName() {
                    $.ajax({
                        type: "post",
                        url: ctx+ "/registeruser/RegisterUser/checkDownScore",
                        data: {userAccount:userAccount,tranScore:tranScore},
                        dataType: "json",
                        success: function(data){
                            if(data.status == "success") {
                                $("#myModal4").modal({backdrop:true});
                                $("#confirmScore").attr("disabled",false);
                                clickautohide(10);
                                var queryIn = TableInit1(languageNow);
                                queryIn.Init();
                                getUserScore(languageNow);
                                $("#tranScore").val("");
                                $("#presentScore").val("");
                            }else if (data.status == 15){
                                $("#myModal4").modal({backdrop:true});
                                $("#confirmScore").attr("disabled",false);
                                clickautohide(15);
                                $("#tranScore").val("");
                                $("#presentScore").val("");
                            }
                        },
                        error:function () {
                            clickautohide(11);
                        }
                    });
                }
            }else {
                if(data.status == "success") {
                    $("#myModal4").modal({backdrop:true});
                    $("#confirmScore").attr("disabled",false);
                    clickautohide(10);
                    var queryIn = TableInit1(languageNow);
                    queryIn.Init();
                    getUserScore(languageNow);
                    $("#tranScore").val("");
                    $("#presentScore").val("");
                }else if (data.status == 15){
                    $("#myModal4").modal({backdrop:true});
                    $("#confirmScore").attr("disabled",false);
                    clickautohide(15);
                    $("#tranScore").val("");
                    $("#presentScore").val("");
                }else if (data.status == 18){
                    $("#myModal4").modal({backdrop:true});
                    $("#confirmScore").attr("disabled",false);
                    clickautohide(25);
                    $("#tranScore").val("");
                    $("#presentScore").val("");
                }else if (data.status == 19){
                    $("#myModal4").modal({backdrop:true});
                    $("#confirmScore").attr("disabled",false);
                    clickautohide(17);
                    $("#tranScore").val("");
                    $("#presentScore").val("");
                }else if (data.status == 20){
                    $("#myModal4").modal({backdrop:true});
                    $("#confirmScore").attr("disabled",false);
                    clickautohide(26);
                    $("#tranScore").val("");
                    $("#presentScore").val("");
                }else {
                    $("#myModal4").modal({backdrop:true});
                    $("#confirmScore").attr("disabled",false);
                    clickautohide(11);
                    $("#tranScore").val("");
                    $("#presentScore").val("");
                }
            }
        },
        error:function () {
            clickautohide(11);
            $("#confirmScore").attr("disabled",false);
        }
    });
});

$("#confirmMemberScore").unbind().click(function () {
    var userAccount = $("#accountMemberShow").html();
    var userScore = $("#nowMemberScore").val();
    var tranScore = $("#tranMemberScore").val();
    var presentMemberScore = $("#presentMemberScore").val();
    var maxvalue = $(".maxvalue").val();
    var value = maxvalue.substring(maxvalue.indexOf(":")+1,maxvalue.length);

    var te= /^[-|+]?(([0-9]\d*[.]?)|(0.))(\d{0,2})?$/;
    if (!te.test(tranScore)){
        clickautohide(21);
        $("#tranMemberScore").focus();
        return;
    }

    if (Number(tranScore) < 0){
        if ((Number(userScore) + Number(tranScore)) < 0){
            clickautohide(17);
            $("#tranMemberScore").focus();
            return;
        }
    }

    if (presentMemberScore == null || presentMemberScore.trim() == ""){
        presentMemberScore = 0;
    }else {
        var te= /^[+]?(([0-9]\d*[.]?)|(0.))(\d{0,2})?$/;
        if (!te.test(presentMemberScore)){
            clickautohide(3);
            $("#presentMemberScore").focus();
            return;
        }
    }

    if (Number(value) < Number(tranScore)){
        clickautohide(20);
        $("#tranMemberScore").focus();
        return;
    }
    $("#confirmMemberScore").attr("disabled",true);
    $.ajax({
        type: "post",
        url: ctx+ "/registeruser/RegisterUser/transferCoinToUser",
        data: {userAccount:userAccount,tranScore:tranScore,MemberType:1,presentScore:presentMemberScore},
        dataType: "json",
        success: function(data){
            if(data.status == "success") {
                $("#myModal44").modal({backdrop:true});
                $("#confirmMemberScore").attr("disabled",false);
                var queryIn = TableInit(languageNow);
                queryIn.Init();
                getUserScore(languageNow);
                clickautohide(10);
                $("#tranMemberScore").val("");
                $("#presentMemberScore").val("");
            }else{
                $("#confirmMemberScore").attr("disabled",false);
                clickautohide(11);
            }
        },
        error:function () {
            clickautohide(11);
        }
    });
});

$("#userChange").unbind().click(function () {
    if ($("#changeAccountDesc").html() != "" || $("#changeNameDesc").html() != ""){
        clickautohide(27);
        return;
    }
    $.ajax({
        type: "post",
        url: ctx+ "/registeruser/RegisterUser/changeUserInfo",
        data: {userAccount:$("#changeAccountNeed").val(),changeAccount:$("#changeAccount").val(),changeName:$("#changeName").val()},
        dataType: "json",
        success: function(data){
            if(data.state == "success") {
                $("#myModal6").modal({backdrop:true});
                clickautohide(10);
                var queryIn = TableInit1(languageNow);
                queryIn.Init();
                $("#changeAccount").val("");
                $("#changeAccountNeed").val("");
                $("#changeName").val("");
            }
        },
        error:function () {
            clickautohide(11);
        }
    });
});

$("#memberChange").unbind().click(function () {
    if ($("#memberAccountDesc").html() != "" || $("#memberNameDesc").html() != ""){
        clickautohide(27);
        return;
    }
    $.ajax({
        type: "post",
        url: ctx+ "/registeruser/RegisterUser/changeUserInfo",
        data: {userAccount:$("#changeMemberNeed").val(),changeAccount:$("#changeMemberAccount").val(),changeName:$("#changeMemberName").val()},
        dataType: "json",
        success: function(data){
            if(data.state == "success") {
                $("#myModal66").modal({backdrop:true});
                clickautohide(10);
                var queryIn = TableInit(languageNow);
                queryIn.Init();
                $("#changeMemberAccount").val("");
                $("#changeMemberNeed").val("");
                $("#changeMemberName").val("");
                $("#changeMemberPhone").val("");
            }
        },
        error:function () {
            clickautohide(11);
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

//管理按钮
function AddFunctionAlty(value,row,index) {
    var closureButton = '';
    if (languageNow == 0){
        if (row.Nullity == 0){
            closureButton = '<button id="closure" CLASS="btn btn-warning" style="margin-left: 5px;margin-top: 2px" type="button" >禁用</button>'
        }else {
            closureButton = '<button id="open" CLASS="btn btn-warning" style="margin-left: 5px;margin-top: 2px" type="button" >解禁</button>'
        }
        return[
           // '<button id="setScore" CLASS="btn btn-warning"  data-am-modal="{target: \'#myModal4\', closeViaDimmer: 0}" type="button" >進分</button>' +
            //'<button id="setScoreRecord" CLASS="btn btn-warning" style="margin-left: 5px;margin-top: 2px" data-am-modal="{target: \'#myModal5\', closeViaDimmer: 0}" type="button" >進分記錄</button>' +
            '<button id="editUser" CLASS="btn btn-warning" style="margin-left: 5px;margin-top: 2px" data-am-modal="{target: \'#myModal6\', closeViaDimmer: 0}" type="button" >編輯</button>' +
            '<button id="queryEveryDayWin" CLASS="btn btn-warning" style="margin-left: 5px;margin-top: 2px" data-am-modal="{target: \'#myModal7\', closeViaDimmer: 0}" type="button" >查賬</button>'+
            '<button id="gameRecord" CLASS="btn btn-warning" style="margin-left: 5px;margin-top: 2px" data-am-modal="{target: \'#myModal8\', closeViaDimmer: 0}" type="button" >遊戲記錄</button>' +
            '<button id="TickUser" CLASS="btn btn-warning" style="margin-left: 5px;margin-top: 2px" type="button" >踢人</button>' +
            closureButton
        ].join("")
    } else if (languageNow == 1){
        if (row.Nullity == 0){
            closureButton = '<button id="closure" CLASS="btn btn-warning" style="margin-left: 5px;margin-top: 2px" type="button" >Disable</button>'
        }else {
            closureButton = '<button id="open" CLASS="btn btn-warning" style="margin-left: 5px;margin-top: 2px" type="button" >Lift the ban</button>'
        }
        return[
            //'<button id="setScore" CLASS="btn btn-warning"  data-am-modal="{target: \'#myModal4\', closeViaDimmer: 0}" type="button" >Deposit</button>' +
           // '<button id="setScoreRecord" CLASS="btn btn-warning" style="margin-left: 5px;margin-top: 2px" data-am-modal="{target: \'#myModal5\', closeViaDimmer: 0}" type="button" >Recharge Record</button>' +
            '<button id="editUser" CLASS="btn btn-warning" style="margin-left: 5px;margin-top: 2px" data-am-modal="{target: \'#myModal6\', closeViaDimmer: 0}" type="button" >Edit</button>' +
            '<button id="queryEveryDayWin" CLASS="btn btn-warning" style="margin-left: 5px;margin-top: 2px" data-am-modal="{target: \'#myModal7\', closeViaDimmer: 0}" type="button" >Bill Record</button>'+
            '<button id="gameRecord" CLASS="btn btn-warning" style="margin-left: 5px;margin-top: 2px" data-am-modal="{target: \'#myModal8\', closeViaDimmer: 0}" type="button" >Game Record</button>' +
            '<button id="TickUser" CLASS="btn btn-warning" style="margin-left: 5px;margin-top: 2px" type="button" >Kicking people</button>' +
            closureButton
        ].join("")
    }
}

//管理按钮
function AddFunctionAlty1(value,row,index) {
    var closureButton = '';
    if (languageNow == 0){
        if (row.Nullity == 0){
            closureButton = '<button id="closureMember" CLASS="btn btn-warning" style="margin-left: 5px;margin-top: 2px" type="button" >禁用</button>'
        }else {
            closureButton = '<button id="openMember" CLASS="btn btn-warning" style="margin-left: 5px;margin-top: 2px" type="button" >解禁</button>'
        }
        return[
           // '<button id="setMemberScore" CLASS="btn btn-warning"  data-am-modal="{target: \'#myModal44\', closeViaDimmer: 0}" type="button" >進分</button>' +
            '<button id="memberScoreRecord" CLASS="btn btn-warning" style="margin-left: 5px;margin-top: 2px" data-am-modal="{target: \'#myModal55\', closeViaDimmer: 0}" type="button" >進分記錄</button>' +
            '<button id="editMember" CLASS="btn btn-warning" style="margin-left: 5px;margin-top: 2px" data-am-modal="{target: \'#myModal66\', closeViaDimmer: 0}" type="button" >編輯</button>' +
            '<button id="cancelMember" CLASS="btn btn-warning" style="margin-left: 5px;margin-top: 2px" data-am-modal="{target: \'\', closeViaDimmer: 0}" type="button" >取消代理</button>' +
            '<button id="memberManagement" CLASS="btn btn-warning" style="margin-left: 5px;margin-top: 2px" data-am-modal="{target: \'#myModal2\', closeViaDimmer: 0}" type="button" >代理總賬</button>' +
            closureButton
        ].join("")
    } else if (languageNow == 1){
        if (row.Nullity == 0){
            closureButton = '<button id="closureMember" CLASS="btn btn-warning" style="margin-left: 5px;margin-top: 2px" type="button" >Deposit</button>'
        }else {
            closureButton = '<button id="openMember" CLASS="btn btn-warning" style="margin-left: 5px;margin-top: 2px" type="button" >Lift the ban</button>'
        }
        return[
            //'<button id="setMemberScore" CLASS="btn btn-warning"  data-am-modal="{target: \'#myModal44\', closeViaDimmer: 0}" type="button" >Deposit</button>' +
            '<button id="memberScoreRecord" CLASS="btn btn-warning" style="margin-left: 5px;margin-top: 2px" data-am-modal="{target: \'#myModal55\', closeViaDimmer: 0}" type="button" >Recharge Record</button>' +
            '<button id="editMember" CLASS="btn btn-warning" style="margin-left: 5px;margin-top: 2px" data-am-modal="{target: \'#myModal66\', closeViaDimmer: 0}" type="button" >Edit</button>' +
            '<button id="cancelMember" CLASS="btn btn-warning" style="margin-left: 5px;margin-top: 2px" data-am-modal="{target: \'\', closeViaDimmer: 0}" type="button" >Cancel proxy</button>' +
            '<button id="memberManagement" CLASS="btn btn-warning" style="margin-left: 5px;margin-top: 2px" data-am-modal="{target: \'#myModal2\', closeViaDimmer: 0}" type="button" >Agent Managaemnt</button>' +
            closureButton
        ].join("")
    }
}

//超链接弹框
function aFormatter(value,row,index) {
    return[
        '<a id="proManage"  data-am-modal="{target: \'#myModalPro\', closeViaDimmer: 0}" type="button" >'+value+'</a>'
    ].join("")
}

//状态判断
window.operateEvents = {
    "click #cancelMember":function(e,value,row,index){
        $.ajax({
            type: "post",
            url: ctx+ "/registeruser/RegisterUser/cancelUser",
            data: {account:row.Accounts},
            dataType: "json",
            success: function(data){
                if(data.state == "success"){
                    clickautohide(10);
                    var queryI = TableInit(languageNow);
                    queryI.Init();
                    var queryIn1 = TableInit1(languageNow);
                    queryIn1.Init();
                }else{
                    clickautohide(11);
                }
            },
            error:function () {
                clickautohide(11);
            }
        });
    },
    "click #setScore":function(e,value,row,index){
        var con = row.Accounts;
        $("#accountShow").html(con);
        $("#nowScore").val((Number(row.Score)/Number(exRate)).toFixed(decimal));
    },
    "click #setMemberScore":function(e,value,row,index){
        var con = row.Accounts;
        $("#accountMemberShow").html(con);
        $("#nowMemberScore").val((Number(row.Score)/Number(exRate)).toFixed(decimal));
    },
    "click #memberManagement":function(e,value,row,index){
        $("#accountNeed2").val(row.Accounts);
        $("#accountShow2").html(row.Accounts);
        var oTable2 = new TableInit2(row.Accounts);
        oTable2.Init();
        BindMemberTotalWin();
    },
    "click #closure":function(e,value,row,index){
        $.ajax({
            type: "post",
            url: ctx+ "/registeruser/RegisterUser/kickUser",
            data: {account:row.Accounts},
            dataType: "json",
            success: function(data){
                if(data.state == "success") {
                    clickautohide(5);
                    var queryIn = TableInit1(languageNow);
                    queryIn.Init();
                }
            },
            error:function () {
                clickautohide(11);
            }
        });
    },
    "click #closureMember":function(e,value,row,index){
        $.ajax({
            type: "post",
            url: ctx+ "/registeruser/RegisterUser/kickMember",
            data: {account:row.Accounts,backgroundName:row.backgroundName},
            dataType: "json",
            success: function(data){
                if(data.state == "success") {
                    clickautohide(5);
                    var queryIn = TableInit(languageNow);
                    queryIn.Init();
                }
            },
            error:function () {
                clickautohide(11);
            }
        });
    },
    "click #openMember":function(e,value,row,index){
        $.ajax({
            type: "post",
            url: ctx+ "/registeruser/RegisterUser/openMember",
            data: {account:row.Accounts,backgroundName:row.backgroundName},
            dataType: "json",
            success: function(data){
                if(data.state == "success") {
                    clickautohide(8);
                    var queryIn = TableInit(languageNow);
                    queryIn.Init();
                }
            },
            error:function () {
                clickautohide(11);
            }
        });
    },
    "click #open":function(e,value,row,index){
        $.ajax({
            type: "post",
            url: ctx+ "/registeruser/RegisterUser/openUser",
            data: {account:row.Accounts},
            dataType: "json",
            success: function(data){
                if(data.state == "success") {
                    clickautohide(8);
                    var queryIn = TableInit1(languageNow);
                    queryIn.Init();
                }
            },
            error:function () {
                clickautohide(11);
            }
        });
    },
    "click #setScoreRecord":function(e,value,row,index){
        $("#accountNeed").val(row.Accounts);
        var oTable = new TableInit5(row.Accounts);
        oTable.Init();
    },
    "click #memberScoreRecord":function(e,value,row,index){
        $("#accountMemberNeed").val(row.Accounts);
        var oTable = new TableInit55(row.Accounts);
        oTable.Init();
    },
    "click #queryEveryDayWin":function(e,value,row,index){
        $("#accountEveryDayNeed").val(row.Accounts);
        var oTable = new TableInit7(row.Accounts);
        oTable.Init();
        $.ajax({
            type: "post",
            url: ctx+ "/registeruser/RegisterUser/queryUserTotalWin",
            data: {account:$("#accountEveryDayNeed").val()},
            dataType: "json",
            success: function(data){
                $("#netGameWin").val("總輸贏:"+ (Number(data.totalWin)/Number(exRate)).toFixed(decimal));
            },
            error:function () {
                clickautohide(11);
            }
        });
    },
    "click #gameRecord":function(e,value,row,index){
        $("#gameLogNeed").val(row.Accounts);
        getSelectTotalData();
        var oTable = new TableInit8(row.Accounts);
        oTable.Init();
    },
    "click #editUser":function(e,value,row,index){
        $("#changeAccount").val(row.Accounts);
        $("#changeAccountNeed").val(row.Accounts);
        $("#changeName").val(row.NickName);
        $("#changeAccountDesc").html("");
        $("#changeNameDesc").html("");
    },
    "click #editMember":function(e,value,row,index){
        $("#changeMemberAccount").val(row.Accounts);
        $("#changeMemberNeed").val(row.Accounts);
        $("#changeMemberName").val(row.NickName);
        $("#memberAccountDesc").html("");
        $("#memberNameDesc").html("");
    },
    "click #TickUser":function(e,value,row,index){
        $.ajax({
            type: "post",
            url: ctx + "/registeruser/RegisterUser/kickUser",
            data: {account: row.Accounts,tickB:"false"},
            dataType: "json",
            success: function (data) {
                if (data.state == "success") {
                    clickautohide(10);
                }
            },
            error: function () {
                clickautohide(11);
            }
        });
    },
    "click #proManage":function(e,value,row,index){
        $("#accountPro").val(row.Accounts);
    },
}

$("#queryAccount").unbind().click(function () {
    var oTable1 = new TableInit1(languageNow);
    oTable1.Init();
});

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
    if (!tePro.test($("#setProbabilityNum").val())){
        clickautohide(1);
        return;
    }

    //判断为大於零的小數
    var teScore= /^[+]?(([0-9]\d*[.]?)|(0.))(\d{0,2})?$/;
    if (!teScore.test($("#setScoreNum").val())){
        clickautohide(21);
        $("#setScoreNum").focus();
        return;
    }

    $.ajax({
        type: "post",
        url: ctx+ "/registeruser/RegisterUser/setProbability",
        data: {cProbability:$("#setProbabilityNum").val(),Account:$("#accountPro").val(),ctrScore:$("#setScoreNum").val(),description:$("#setDescription").val(),NewUser:"1"},
        dataType: "json",
        success: function(data){
            if(data.state == "success"){
                clickautohide(10);
                $('#myModalPro').modal({backdrop:true});
                $("#setProbabilityNum").val("");
                $("#setScoreNum").val("");
                $("#setDescription").val("");
                $("#accountPro").val("");
                var oTable = new TableInit1(languageNow);
                oTable.Init();
            }
        },
        error:function () {
            clickautohide(11);
        }
    });
});

var TableInit = function (language) {
    var title=[];
    if (language == 0){
        title= ['序號','賬號','分數','名字','電話','操作']
    }else if (language == 1){
        title= ['Number','Account','Score','NickName','User Moblie','Operating']
    }
    var oTableInit = new Object();
    var h = $(window).height()-($(window).height()+150)/2;
    if (h < 200){
        h = 200;
    }
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/registeruser/RegisterUser/queryBindMember',         //請求后台的URL（*）
            method: 'get',                      //請求方式（*）
            toolbar: '#toolbar',                //工具按钮用哪个容器
            striped: true,                      //是否显示行间隔色
            cache: false,                       //是否使用缓存，默认为true，所以一般情况下需要設置一下这个属性（*）
            pagination: true,                   //是否显示分页（*）
            sortable: true,                     //是否启用排序
            sortOrder: "asc",                   //排序方式
            queryParams: oTableInit.queryParams,//传递参數（*）
            sidePagination: "client",           //分页方式：client客户端分页，server服务端分页（*）
            pageNumber:1,                       //初始化加载第一页，默认第一页
            pageSize: 50,                       //每页的记录行數（*）
            pageList: [50, 100, 1000],        //可供選擇的每页的行數（*）
            search: false,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            // strictSearch: true,
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            height: h,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "UserId",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            rowStyle: function (row, index) {
                var style = "";
                if(row.Nullity==1){
                    style='danger';
                }
                return { classes: style }
            },
            columns: [{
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
                field: 'Accounts',
                title: title[1],
                align: 'center',
                sortable:true
            },{
                field: 'Score',
                title: title[2],
                align: 'center',
                sortable:true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            },{
                field: 'NickName',
                title: title[3],
                align: 'center',
                sortable:true
            },{
                field: 'RegisterMobile',
                title: title[4],
                align: 'center',
                sortable:true
            },{
                field: 'button',
                title: title[5],
                align: 'center',
                events:operateEvents,
                formatter:AddFunctionAlty1
            }]
        });
    };

    //得到查詢的参數
    oTableInit.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            PageSize: params.limit,   //页面大小
            PageIndex: params.offset,  //页码
            // sortOrder: params.order,//排序
            // sortName:params.sort,//排序字段
        };
        return temp;
    };
    return oTableInit;
};

var TableInit1 = function (language) {
    var title=[];
    if (language == 0){
        title= ['序號','賬號','暱稱','分數','作弊率','作弊分數','渠道ID','是否在線','是否充值','創建時間','電話','操作']
    }else if (language == 1){
        title= ['Number','Account','NickName','Score','Cheating Rate','Cheating Score','AgentID','Online/Offline','Recharge/Uncharged','Registration time','Mobile','Operating']
    }
    var oTableInit1 = new Object();
    var h = ($(window).height())/2;
    if (h < 200){
        h = 200;
    }
    //初始化Table
    oTableInit1.Init = function () {
        $('#maintable1').bootstrapTable('destroy');
        $('#maintable1').bootstrapTable({
            url:ctx+ '/registeruser/RegisterUser/queryBindUser',         //請求后台的URL（*）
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
            pageSize: 50,                       //每页的记录行數（*）
            pageList: [50, 100, 1000],        //可供選擇的每页的行數（*）
            search: false,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            // strictSearch: true,
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            height: h,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "Accounts",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            rowStyle: function (row, index) {
                var style = "";
                if(row.Nullity==1){
                    style='danger';
                }
                return { classes: style }
            },
            columns: [{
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
                field: 'Accounts',
                title: title[1],
                align: 'center',
                sortable:true,
                // events:operateEvents,
                // formatter:aFormatter
            },{
                field: 'UserID',
                title: '用户ID',
                align: 'center',
                sortable:true,
                // events:operateEvents,
                // formatter:aFormatter
            },{
                field: 'NickName',
                title: title[2],
                align: 'center',
                sortable:true
            },{
                field: 'Score',
                title: title[3],
                align: 'center',
                sortable:true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            },{
                field: 'SpreaderID',
                title: title[6],
                align: 'center',
                sortable:true
            },{
                field: 'online',
                title: title[7],
                align: 'center',
                sortable:true,
                cellStyle :function (value, row, index) {
                    if(value == "在線" || value == "Online"){
                        return {
                            css:{"color":"#932b22"}
                        }
                    }else {
                        return {
                            css:{"color":"#676767"}
                        }
                    }
                }
            },{
                field: 'TotalRecharge',
                title: title[8],
                align: 'center',
                sortable:true,
                cellStyle :function (value, row, index) {
                    if(value == 0){
                        return {
                            css:{"color":"#932b22"}
                        }
                    }else {
                        return {
                            css:{"color":"#676767"}
                        }
                    }
                },
                formatter: function (value, row, index) {
                    if(value == 0){
                        if (language == 0){
                            return "無充值";
                        } else if (language == 1){
                            return "Uncharged";
                        }
                    }else {
                        if (language == 0){
                            return "有充值";
                        } else if (language == 1){
                            return "Recharge";
                        }
                    }
                },
            },{
                field: 'RegisterDate',
                title: title[9],
                align: 'center',
                sortable:true,
                formatter: function (value, row, index) {
                    return changeDateFormat(value)
                }
            },{
                field: 'RegisterMobile',
                title: title[10],
                align: 'center',
                sortable:true
            },{
                field: 'button',
                title: title[11],
                align: 'center',
                events:operateEvents,
                formatter:AddFunctionAlty
            }]
        });
    };

    //得到查詢的参數
    oTableInit1.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            PageSize: params.limit,   //页面大小
            PageIndex: params.offset,  //页码
            // sortOrder: params.order,//排序
            // sortName:params.sort,//排序字段
            Account:$("#account").val()
        };
        return temp;
    };
    return oTableInit1;
};

var TableInit2 = function (Accounts) {
    var title = [];
    if (languageNow == 0){
        title = ["賬號","分數"];
    } else if (languageNow == 1){
        title = ["Account","Score"];
    }
    var oTableInit2 = new Object();
    //初始化Table
    oTableInit2.Init = function () {
        $('#maintable2').bootstrapTable('destroy');
        $('#maintable2').bootstrapTable({
            url:ctx+ '/registeruser/RegisterUser/queryBindMemberScore',         //請求后台的URL（*）
            method: 'get',                      //請求方式（*）
            toolbar: '#toolbar',                //工具按钮用哪个容器
            striped: true,                      //是否显示行间隔色
            cache: false,                       //是否使用缓存，默认为true，所以一般情况下需要設置一下这个属性（*）
            pagination: true,                   //是否显示分页（*）
            sortable: true,                     //是否启用排序
            sortOrder: "asc",                   //排序方式
            queryParams: oTableInit2.queryParams,//传递参數（*）
            sidePagination: "client",           //分页方式：client客户端分页，server服务端分页（*）
            pageNumber:1,                       //初始化加载第一页，默认第一页
            pageSize: 10,                       //每页的记录行數（*）
            pageList: [10, 25, 50, 100, 1000],        //可供選擇的每页的行數（*）
            search: false,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            // strictSearch: true,
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            height: 550,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "Accounts",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [{
                field: 'Accounts',
                title: title[0],
                align: 'center',
            },{
                field: 'NetGameScore',
                title: title[1],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            }]
        });
    };

    //得到查詢的参數
    oTableInit2.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            PageSize: params.limit,   //页面大小
            PageIndex: params.offset,  //页码
            sortOrder: params.order,//排序
            sortName:params.sort,//排序字段
            begindate:$("#DateBegin2").val(),
            enddate:$("#DateEnd2").val(),
            Accounts:Accounts
        };
        return temp;
    };
    return oTableInit2;
};

var TableInit3 = function () {
    var title = [];
    if (languageNow == 0){
        title = ["賬號","贏錢"];
    } else if (languageNow == 1){
        title = ["Account","Win Score"];
    }
    var oTableInit3 = new Object();
    //初始化Table
    oTableInit3.Init = function () {
        $('#maintable3').bootstrapTable('destroy');
        $('#maintable3').bootstrapTable({
            url:ctx+ '/registeruser/RegisterUser/queryBindUserScore',         //請求后台的URL（*）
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
            pageSize: 100,                       //每页的记录行數（*）
            pageList: [100, 1000],        //可供選擇的每页的行數（*）
            search: false,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            // strictSearch: true,
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            height: 550,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "UserID",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [{
                field: 'Accounts',
                title: title[0],
                align: 'center',
            },{
                field: 'NetGameScore',
                title: title[1],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            }]
        });
    };

    //得到查詢的参數
    oTableInit3.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            PageSize: params.limit,   //页面大小
            PageIndex: params.offset,  //页码
            sortOrder: params.order,//排序
            sortName:params.sort,//排序字段
            begindate:$("#DateBegin3").val(),
            enddate:$("#DateEnd3").val()
        };
        return temp;
    };

    BindUserTotalWin();

    return oTableInit3;
};

var TableInit5 = function (account) {
    if ($("#transType").val() == 5 || $("#transType").val() == 4){
        var title = [];
        if (languageNow == 0){
            title = ["操作者","被操作者","變動分數","贈送分數","變動后分數","類型","日期"];
        } else if (languageNow == 1){
            title = ["Operator","Operated person","Change Score","Gift Score","Post-change score","Type","Date"];
        }
        var oTableInit5 = new Object();
        //初始化Table
        oTableInit5.Init = function () {
            $('#maintable5').bootstrapTable('destroy');
            $('#maintable5').bootstrapTable({
                url:ctx+ '/registeruser/RegisterUser/queryUpDownRecord',         //請求后台的URL（*）
                method: 'get',                      //請求方式（*）
                toolbar: '#toolbar',                //工具按钮用哪个容器
                striped: true,                      //是否显示行间隔色
                cache: false,                       //是否使用缓存，默认为true，所以一般情况下需要設置一下这个属性（*）
                pagination: true,                   //是否显示分页（*）
                sortable: true,                     //是否启用排序
                sortOrder: "asc",                   //排序方式
                queryParams: oTableInit5.queryParams,//传递参數（*）
                sidePagination: "server",           //分页方式：client客户端分页，server服务端分页（*）
                pageNumber:1,                       //初始化加载第一页，默认第一页
                pageSize: 10,                       //每页的记录行數（*）
                pageList: [10, 25, 50, 100, 1000],        //可供選擇的每页的行數（*）
                search: false,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
                // strictSearch: true,
                showColumns: false,                  //是否显示所有的列
                showRefresh: false,                  //是否显示刷新按钮
                minimumCountColumns: 2,             //最少允许的列數
                clickToSelect: true,                //是否启用点击选中行
                height: 550,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
                uniqueId: "UserId",                     //每一行的唯一标识，一般为主键列
                showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
                cardView: false,                    //是否显示详细视图
                detailView: false,                   //是否显示父子表
                columns: [{
                    field: 'TarAccount',
                    title: title[0],
                    align: 'center',
                },{
                    field: 'Account',
                    title: title[1],
                    align: 'center',
                },{
                    field: 'ChangeScore',
                    title: title[2],
                    align: 'center',
                    formatter:function (value,row,index) {
                        return (Number(value)/Number(exRate)).toFixed(decimal);
                    }
                },{
                    field: 'PresentScore',
                    title: title[3],
                    align: 'center',
                    formatter:function (value,row,index) {
                        return (Number(value)/Number(exRate)).toFixed(decimal);
                    }
                },{
                    field: 'NewScore',
                    title: title[4],
                    align: 'center',
                    formatter:function (value,row,index) {
                        return (Number(value)/Number(exRate)).toFixed(decimal);
                    }
                },{
                    field: 'Type',
                    title: title[5],
                    align: 'center',
                    formatter: function (value, row, index) {
                        if (value == 4){
                            if (languageNow == 0){
                                return "註冊";
                            } else if (languageNow == 1){
                                return "register";
                            }
                        }else {
                            if (languageNow == 0){
                                return "贈送";
                            } else if (languageNow == 1){
                                return "gift";
                            }
                        }
                    }
                },{
                    field: 'CollectDate',
                    title: title[6],
                    align: 'center',
                    formatter: function (value, row, index) {
                        return changeDateFormat(value)
                    }
                }]
            });
        };

        //得到查詢的参數
        oTableInit5.queryParams = function (params) {
            var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
                PageSize: params.limit,   //页面大小
                PageIndex: params.offset,  //页码
                sortOrder: params.order,//排序
                sortName:params.sort,//排序字段
                begindate:$("#DateBegin5").val(),
                enddate:$("#DateEnd5").val(),
                account:account,
                transType:$("#transType option:selected").val()
            };
            return temp;
        };
        return oTableInit5;
    } else {
        var title = [];
        if (languageNow == 0){
            title = ["操作者","被操作者","變動分數","變動后分數","類型","日期"];
        } else if (languageNow == 1){
            title = ["Operator","Operated person","Change Score","Post-change score","Type","Date"];
        }
        var oTableInit5 = new Object();
        //初始化Table
        oTableInit5.Init = function () {
            $('#maintable5').bootstrapTable('destroy');
            $('#maintable5').bootstrapTable({
                url:ctx+ '/registeruser/RegisterUser/queryUpDownRecord',         //請求后台的URL（*）
                method: 'get',                      //請求方式（*）
                toolbar: '#toolbar',                //工具按钮用哪个容器
                striped: true,                      //是否显示行间隔色
                cache: false,                       //是否使用缓存，默认为true，所以一般情况下需要設置一下这个属性（*）
                pagination: true,                   //是否显示分页（*）
                sortable: true,                     //是否启用排序
                sortOrder: "asc",                   //排序方式
                queryParams: oTableInit5.queryParams,//传递参數（*）
                sidePagination: "server",           //分页方式：client客户端分页，server服务端分页（*）
                pageNumber:1,                       //初始化加载第一页，默认第一页
                pageSize: 10,                       //每页的记录行數（*）
                pageList: [10, 25, 50, 100, 1000],        //可供選擇的每页的行數（*）
                search: false,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
                // strictSearch: true,
                showColumns: false,                  //是否显示所有的列
                showRefresh: false,                  //是否显示刷新按钮
                minimumCountColumns: 2,             //最少允许的列數
                clickToSelect: true,                //是否启用点击选中行
                height: 550,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
                uniqueId: "UserId",                     //每一行的唯一标识，一般为主键列
                showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
                cardView: false,                    //是否显示详细视图
                detailView: false,                   //是否显示父子表
                columns: [{
                    field: 'TarAccount',
                    title: title[0],
                    align: 'center',
                },{
                    field: 'Account',
                    title: title[1],
                    align: 'center',
                },{
                    field: 'ChangeScore',
                    title: title[2],
                    align: 'center',
                    formatter:function (value,row,index) {
                        return (Number(value)/Number(exRate)).toFixed(decimal);
                    }
                },{
                    field: 'NewScore',
                    title: title[3],
                    align: 'center',
                    formatter:function (value,row,index) {
                        return (Number(value)/Number(exRate)).toFixed(decimal);
                    }
                },{
                    field: 'Type',
                    title: title[4],
                    align: 'center',
                    formatter: function (value, row, index) {
                        if(value == 1){
                            if (languageNow == 0){
                                return "上分";
                            } else if (languageNow == 1){
                                return "Deposit";
                            }
                        }else if (value == 2){
                            if (languageNow == 0){
                                return "下分";
                            } else if (languageNow == 1){
                                return "Withdrawal";
                            }
                        }else if (value == 3){
                            if (languageNow == 0){
                                return "紅包";
                            } else if (languageNow == 1){
                                return "Angpow";
                            }
                        }
                    }
                },{
                    field: 'CollectDate',
                    title: title[5],
                    align: 'center',
                    formatter: function (value, row, index) {
                        return changeDateFormat(value)
                    }
                }]
            });
        };

        //得到查詢的参數
        oTableInit5.queryParams = function (params) {
            var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
                PageSize: params.limit,   //页面大小
                PageIndex: params.offset,  //页码
                sortOrder: params.order,//排序
                sortName:params.sort,//排序字段
                begindate:$("#DateBegin5").val(),
                enddate:$("#DateEnd5").val(),
                account:account,
                transType:$("#transType option:selected").val()
            };
            return temp;
        };
        return oTableInit5;
    }
};

var TableInit55 = function (account) {
    if ($("#transMemberType").val() == 5 || $("#transMemberType").val() == 4){
        var title = [];
        if (languageNow == 0){
            title = ["操作者","被操作者","變動分數","贈送分數","變動后分數","類型","日期"];
        } else if (languageNow == 1){
            title = ["Operator","Operated person","Change Score","Gift Score","Post-change score","Type","Date"];
        }
        var oTableInit55 = new Object();
        //初始化Table
        oTableInit55.Init = function () {
            $('#maintable55').bootstrapTable('destroy');
            $('#maintable55').bootstrapTable({
                url:ctx+ '/registeruser/RegisterUser/queryUpDownRecord',         //請求后台的URL（*）
                method: 'get',                      //請求方式（*）
                toolbar: '#toolbar',                //工具按钮用哪个容器
                striped: true,                      //是否显示行间隔色
                cache: false,                       //是否使用缓存，默认为true，所以一般情况下需要設置一下这个属性（*）
                pagination: true,                   //是否显示分页（*）
                sortable: true,                     //是否启用排序
                sortOrder: "asc",                   //排序方式
                queryParams: oTableInit55.queryParams,//传递参數（*）
                sidePagination: "server",           //分页方式：client客户端分页，server服务端分页（*）
                pageNumber:1,                       //初始化加载第一页，默认第一页
                pageSize: 10,                       //每页的记录行數（*）
                pageList: [10, 25, 50, 100, 1000],        //可供選擇的每页的行數（*）
                search: false,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
                // strictSearch: true,
                showColumns: false,                  //是否显示所有的列
                showRefresh: false,                  //是否显示刷新按钮
                minimumCountColumns: 2,             //最少允许的列數
                clickToSelect: true,                //是否启用点击选中行
                height: 550,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
                uniqueId: "UserId",                     //每一行的唯一标识，一般为主键列
                showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
                cardView: false,                    //是否显示详细视图
                detailView: false,                   //是否显示父子表
                columns: [{
                    field: 'TarAccount',
                    title: title[0],
                    align: 'center',
                },{
                    field: 'Account',
                    title: title[1],
                    align: 'center',
                },{
                    field: 'ChangeScore',
                    title: title[2],
                    align: 'center',
                    formatter:function (value,row,index) {
                        return (Number(value)/Number(exRate)).toFixed(decimal);
                    }
                },{
                    field: 'PresentScore',
                    title: title[3],
                    align: 'center',
                    formatter:function (value,row,index) {
                        return (Number(value)/Number(exRate)).toFixed(decimal);
                    }
                },{
                    field: 'NewScore',
                    title: title[4],
                    align: 'center',
                    formatter:function (value,row,index) {
                        return (Number(value)/Number(exRate)).toFixed(decimal);
                    }
                },{
                    field: 'Type',
                    title: title[5],
                    align: 'center',
                    formatter: function (value, row, index) {
                        if (value == 4){
                            if (languageNow == 0){
                                return "註冊";
                            } else if (languageNow == 1){
                                return "register";
                            }
                        }else {
                            if (languageNow == 0){
                                return "贈送";
                            } else if (languageNow == 1){
                                return "gift";
                            }
                        }
                    }
                },{
                    field: 'CollectDate',
                    title: title[6],
                    align: 'center',
                    formatter: function (value, row, index) {
                        return changeDateFormat(value)
                    }
                }]
            });
        };

        //得到查詢的参數
        oTableInit55.queryParams = function (params) {
            var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
                PageSize: params.limit,   //页面大小
                PageIndex: params.offset,  //页码
                sortOrder: params.order,//排序
                sortName:params.sort,//排序字段
                begindate:$("#DateBegin55").val(),
                enddate:$("#DateEnd55").val(),
                account:account,
                transType:$("#transMemberType option:selected").val()
            };
            return temp;
        };
        return oTableInit55;
    } else {
        var title = [];
        if (languageNow == 0){
            title = ["操作者","被操作者","變動分數","變動后分數","類型","日期"];
        } else if (languageNow == 1){
            title = ["Operator","Operated person","Change Score","Post-change score","Type","Date"];
        }
        var oTableInit55 = new Object();
        //初始化Table
        oTableInit55.Init = function () {
            $('#maintable55').bootstrapTable('destroy');
            $('#maintable55').bootstrapTable({
                url:ctx+ '/registeruser/RegisterUser/queryUpDownRecord',         //請求后台的URL（*）
                method: 'get',                      //請求方式（*）
                toolbar: '#toolbar',                //工具按钮用哪个容器
                striped: true,                      //是否显示行间隔色
                cache: false,                       //是否使用缓存，默认为true，所以一般情况下需要設置一下这个属性（*）
                pagination: true,                   //是否显示分页（*）
                sortable: true,                     //是否启用排序
                sortOrder: "asc",                   //排序方式
                queryParams: oTableInit55.queryParams,//传递参數（*）
                sidePagination: "server",           //分页方式：client客户端分页，server服务端分页（*）
                pageNumber:1,                       //初始化加载第一页，默认第一页
                pageSize: 10,                       //每页的记录行數（*）
                pageList: [10, 25, 50, 100, 1000],        //可供選擇的每页的行數（*）
                search: false,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
                // strictSearch: true,
                showColumns: false,                  //是否显示所有的列
                showRefresh: false,                  //是否显示刷新按钮
                minimumCountColumns: 2,             //最少允许的列數
                clickToSelect: true,                //是否启用点击选中行
                height: 550,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
                uniqueId: "UserId",                     //每一行的唯一标识，一般为主键列
                showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
                cardView: false,                    //是否显示详细视图
                detailView: false,                   //是否显示父子表
                columns: [{
                    field: 'TarAccount',
                    title: title[0],
                    align: 'center',
                },{
                    field: 'Account',
                    title: title[1],
                    align: 'center',
                },{
                    field: 'ChangeScore',
                    title: title[2],
                    align: 'center',
                    formatter:function (value,row,index) {
                        return (Number(value)/Number(exRate)).toFixed(decimal);
                    }
                },{
                    field: 'NewScore',
                    title: title[3],
                    align: 'center',
                    formatter:function (value,row,index) {
                        return (Number(value)/Number(exRate)).toFixed(decimal);
                    }
                },{
                    field: 'Type',
                    title: title[4],
                    align: 'center',
                    formatter: function (value, row, index) {
                        if(value == 1){
                            if (languageNow == 0){
                                return "上分";
                            } else if (languageNow == 1){
                                return "Deposit";
                            }
                        }else if (value == 2){
                            if (languageNow == 0){
                                return "下分";
                            } else if (languageNow == 1){
                                return "Withdrawal";
                            }
                        }else if (value == 3){
                            if (languageNow == 0){
                                return "紅包";
                            } else if (languageNow == 1){
                                return "Angpow";
                            }
                        }
                    }
                },{
                    field: 'CollectDate',
                    title: title[5],
                    align: 'center',
                    formatter: function (value, row, index) {
                        return changeDateFormat(value)
                    }
                }]
            });
        };

        //得到查詢的参數
        oTableInit55.queryParams = function (params) {
            var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
                PageSize: params.limit,   //页面大小
                PageIndex: params.offset,  //页码
                sortOrder: params.order,//排序
                sortName:params.sort,//排序字段
                begindate:$("#DateBegin55").val(),
                enddate:$("#DateEnd55").val(),
                account:account,
                transType:$("#transMemberType option:selected").val()
            };
            return temp;
        };
        return oTableInit55;
    }
};

var TableInit7 = function (account) {
    var title = [];
    if (languageNow == 0){
        title = ["日期","贏錢"];
    } else if (languageNow == 1){
        title = ["Date","Win Score"];
    }
    var oTableInit7 = new Object();
    //初始化Table
    oTableInit7.Init = function () {
        $('#maintable7').bootstrapTable('destroy');
        $('#maintable7').bootstrapTable({
            url:ctx+ '/registeruser/RegisterUser/queryEveryDayWin',         //請求后台的URL（*）
            method: 'get',                      //請求方式（*）
            toolbar: '#toolbar',                //工具按钮用哪个容器
            striped: true,                      //是否显示行间隔色
            cache: false,                       //是否使用缓存，默认为true，所以一般情况下需要設置一下这个属性（*）
            pagination: true,                   //是否显示分页（*）
            sortable: true,                     //是否启用排序
            sortOrder: "asc",                   //排序方式
            queryParams: oTableInit7.queryParams,//传递参數（*）
            sidePagination: "server",           //分页方式：client客户端分页，server服务端分页（*）
            pageNumber:1,                       //初始化加载第一页，默认第一页
            pageSize: 10,                       //每页的记录行數（*）
            pageList: [10, 25, 50, 100, 1000],        //可供選擇的每页的行數（*）
            search: false,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            // strictSearch: true,
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            height: 550,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "UserId",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [{
                field: 'AgoDate',
                title: title[0],
                align: 'center',
            },{
                field: 'tScore',
                title: title[1],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            }]
        });
    };

    //得到查詢的参數
    oTableInit7.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            PageSize: params.limit,   //页面大小
            PageIndex: params.offset,  //页码
            sortOrder: params.order,//排序
            sortName:params.sort,//排序字段
            DateBegin:$("#DateBegin7").val(),
            DateEnd:$("#DateEnd7").val(),
            account:account
        };
        return temp;
    };
    return oTableInit7;
};

var TableInit8 = function (account) {
    var title = [];
    if (languageNow == 0){
        title = ["房間信息","开始時間","结束時間","金幣變動","進入時金幣","押註金額","押註次數","遊戲日誌"];
    } else if (languageNow == 1){
        title = ["Room information","Start Time","End Time","Change Score","Start Score","Bet amount","Number of bets","Game Log"];
    }
    var oTableInit8 = new Object();
    //初始化Table
    oTableInit8.Init = function () {
        $('#maintable8').bootstrapTable('destroy');
        $('#maintable8').bootstrapTable({
            url:ctx+ '/registeruser/RegisterUser/queryEveryDayLog',         //請求后台的URL（*）
            method: 'get',                      //請求方式（*）
            toolbar: '#toolbar',                //工具按钮用哪个容器
            striped: true,                      //是否显示行间隔色
            cache: false,                       //是否使用缓存，默认为true，所以一般情况下需要設置一下这个属性（*）
            pagination: true,                   //是否显示分页（*）
            sortable: true,                     //是否启用排序
            sortOrder: "asc",                   //排序方式
            queryParams: oTableInit8.queryParams,//传递参數（*）
            sidePagination: "server",           //分页方式：client客户端分页，server服务端分页（*）
            pageNumber:1,                       //初始化加载第一页，默认第一页
            pageSize: 10,                       //每页的记录行數（*）
            pageList: [10, 25, 50, 100, 1000],        //可供選擇的每页的行數（*）
            search: false,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            // strictSearch: true,
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            height: 550,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "UserId",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [{
                field: 'serverId',
                title: title[0],
                align: 'center'
            }, {
                field: 'StartTime',
                title: title[1],
                sortable : true,
                align: 'center',
                formatter: function (value, row, index) {
                    return changeDateFormat(value)
                }
            }, {
                field: 'EndTime',
                title: title[2],
                align: 'center',
                formatter: function (value, row, index) {
                    return changeDateFormat(value)
                }
            }, {
                field: 'coinChange',
                title: title[3],
                align: 'center',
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
            }, {
                field: 'StartScore',
                title: title[4],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            },{
                field: 'Defray',
                title: title[5],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            },{
                field: 'DefrayTimes',
                title: title[6],
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
            }
            // ,{
            //     field: 'Remark',
            //     title: title[7],
            //     align: 'center',
            // }
            ]
        });
    };

    //得到查詢的参數
    oTableInit8.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            PageSize: params.limit,   //页面大小
            PageIndex: params.offset,  //页码
            logDayBegin:$("#DateBegin8").val(),
            logDayEnd:$("#DateEnd8").val(),
            sortOrder: params.order,//排序
            sortName:params.sort,//排序字段
            account:account,
            gamePerformances:$("#gamePerformances option:selected").val()
        };
        return temp;
    };
    return oTableInit8;
};

function changeNumDateFormat(value) {
    var text = value + "";
    var re=/(?=(?!\b)(\d{3})+$)/g; //分割數字 1,000
    text = text.replace(re,",");
    return text;
}

function rightChoose(){
    $.ajax({
        type: "post",
        url: ctx+ "/registeruser/RegisterUser/queryRight",
        dataType: "json",
        success: function(data){
            var html = "";
            for(var i=0;i<data.length;i++){
                html +=  '<label class="am-checkbox-inline">'
                html +=  '<input type="checkbox" name="checkbox"  value="'+data[i].keys+'" data-am-ucheck>'+data[i].value+' </label>'
            }
            $("#right").empty().append(html);
        }
    });
}

function getSelectTotalData() {
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/registeruser/RegisterUser/querySelectData",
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

DatetimeBegin1();
function DatetimeBegin1() {
    $('#datetimepicker3').datetimepicker({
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
DatetimeEnd1(languageDate);
function DatetimeEnd1(languageDate) {
    $('#datetimepicker4').datetimepicker({
        language: languageDate,//显示中文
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
    // document.getElementById("enddate").value = mydate;
}

DatetimeBegin2(languageDate);
function DatetimeBegin2(languageDate) {
    $('#datetimepicker5').datetimepicker({
        language: languageDate,//显示中文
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
DatetimeEnd2(languageDate);
function DatetimeEnd2(languageDate) {
    $('#datetimepicker6').datetimepicker({
        language: languageDate,//显示中文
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
    // document.getElementById("enddate").value = mydate;
}

DatetimeBegin3(languageDate);
function DatetimeBegin3(languageDate) {
    $('#datetimepicker55').datetimepicker({
        language: languageDate,//显示中文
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
DatetimeEnd3(languageDate);
function DatetimeEnd3(languageDate) {
    $('#datetimepicker65').datetimepicker({
        language: languageDate,//显示中文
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
    // document.getElementById("enddate").value = mydate;
}

DatetimeBegin4(languageDate);
function DatetimeBegin4(languageDate) {
    $('#datetimepicker7').datetimepicker({
        language: languageDate,//显示中文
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
DatetimeEnd4(languageDate);
function DatetimeEnd4(languageDate) {
    $('#datetimepicker8').datetimepicker({
        language: languageDate,//显示中文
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
    // document.getElementById("enddate").value = mydate;
}

DatetimeBegin5(languageDate);
function DatetimeBegin5(languageDate) {
    $('#datetimepicker9').datetimepicker({
        language: languageDate,//显示中文
        format: 'yyyy-mm-dd hh:ii',//显示格式
        // minView: "month",//設置只显示到月份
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
    // document.getElementById("enddate").value = mydate;
}
DatetimeEnd5(languageDate);
function DatetimeEnd5(languageDate) {
    $('#datetimepicker10').datetimepicker({
        language: languageDate,//显示中文
        format: 'yyyy-mm-dd hh:ii',//显示格式
        // minView: "month",//設置只显示到月份
        // initialDate: new Date(),
        autoclose: true,//选中自动关闭
        todayBtn: true,//显示今日按钮
        locale: moment.locale('zh-cn')
    });
    // //默认获取当前日期
    var today = new Date();
    var nowdate = (today.getFullYear()) + "-" + (today.getMonth() + 1) + "-" + today.getDate();
    //对日期格式进行处理
    var date = new Date(nowdate);
    var mon = date.getMonth() + 1;
    var day = date.getDate();
    var mydate = date.getFullYear() + "-" + (mon < 10 ? "0" + mon : mon) + "-" + (day < 10 ? "0" + day : day);
    // document.getElementById("enddate").value = mydate;
}
