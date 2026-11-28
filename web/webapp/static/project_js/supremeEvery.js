var chk_value =[];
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
    url: ctx + "/SupremeEvery/SupremeInfo/language",
    dataType: "json",
    success: function (data) {
        languageNow = data.language;
        exRate = data.exRate;
        decimal = data.decimal;
        if (languageNow == 0) {
            languageDate = 'zh-CN';
            prompt = ["非法字符,靚號ID必須為正整數!",
                "靚號ID為空！",
                "此ID已經註冊,請使用其它ID!",
                "設置代理成功!",
                "封殺玩家賬號成功!",
                "操作失敗!",
                "封殺玩家賬號失敗!",
                "解凍玩家賬號成功!",
                "取消代理成功!",
                "設置成功!",
                "非法字符,請輸入整數!",
                "操作成功!",
                "兩次輸入的密碼不一致,請重新輸入!",
                "後台登錄名不能為空!",
                "後台登錄名含有非法字符,請重新輸入!",
                "當前遊戲ID為空,或遊戲ID不存在,請重新輸入!",
                "請選擇權限!",
                "後台登錄名重複,請重新輸入!",
                "權限修改成功!",
                "轉賬成功!",
                "不能給自己轉賬!",
                "非法字符,轉賬金額必須為正整數!",
                "非法字符,ID必須為正整數！",
                "非法ID,ID必須小於10位數字!",
                "暱稱已存在請重新輸入!",
                "請輸入需要修改的暱稱名!",
                "轉賬金額必須為正整數!",
                "初始化密碼成功!",
                "該ID為黑卡用戶!"]
        } else if (languageNow == 1) {
            languageDate = 'en';
            prompt = ["ID must be a positive integer!",
                "ID is empty!",
                "This ID has been registered!",
                "Agent setup successful!",
                "Blocked player account success!",
                "Operation failure!",
                "Blocked player account failure!",
                "Unlock player account successful!",
                "Cancel agent successful!",
                "Operation successful!",
                "Please enter integer!",
                "Operation successful!",
                "Two input password is not consistent!",
                "Login name cannot be empty!",
                "Login name contains illegal characters!",
                "ID does not exist!",
                "Please select permission!",
                "Login name already exists!",
                "Permission modified successfully!",
                "Transfer success!",
                "Can't transfer to yourself!",
                "The amount must be a positive integer!",
                "ID must be a positive integer！",
                "ID must be less than 10 digits!",
                "Nickname already exists!",
                "Please enter a nickname!",
                "The amount must be a positive integer!",
                "Initialization password successful!",
                "This ID is test account!"]
        }
        //1.初始化Table
        var oTable = new TableInit(data.language);
        oTable.Init();
        DatetimeBegin(languageDate);
        DatetimeEnd(languageDate);

        $(".inputElem").keyup(function (event) {
            var txt = $(this).val();
            var keyCode = event.which;
            if (txt.length <= 0) {
                $("#fixval").hide();
            } else {
                if ($.isNumeric(txt) !== true || keyCode == 32) {//判断輸入类型，并去除空格
                    $(this).val(txt.slice(0, -1));  //截掉非數字和空格
                    return false;
                }
                var re = /(?=(?!\b)(\d{3})+$)/g; //分割數字 1,000
                txt = txt.replace(re, ",");
                $("#fixval").html(txt).show();
            }
        });
        showData();
    }
});

function showNum() {
    var txt =  $(".inputElem").val();
    var keyCode = event.which;
    if ( txt.length<=0 ) {
        $("#fixval").hide();
    }else{
        if ( $.isNumeric(txt) !== true || keyCode==32 ){//判断輸入类型，并去除空格
            $(this).val( txt.slice(0,-1) );  //截掉非數字和空格
            return false;
        }
        var re=/(?=(?!\b)(\d{3})+$)/g; //分割數字 1,000
        txt = txt.replace(re,",");
        $("#fixval").html(txt).show();
    }
}

//查詢
$("#query").unbind().click(function () {
    var queryInfo = TableInit(languageNow);
    queryInfo.Init();
});

//重置查詢框
$("#reset").unbind().click(function () {
    $("#begindate").val("");
    $("#enddate").val("");
    $("#userIdQuery").val("");
});

function rightChoose(){
    $.ajax({
        type: "post",
        url: ctx+ "/SupremeEvery/SupremeInfo/queryRight",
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

function rightChooseModal(){
    $.ajax({
        type: "post",
        url: ctx+ "/SupremeEvery/SupremeInfo/queryRight",
        dataType: "json",
        success: function(data){
            var html = "";
            for(var i=0;i<data.length;i++){
                html +=  '<label class="am-checkbox-inline">'
                html +=  '<input type="checkbox" name="checkboxmodel"  value="'+data[i].keys+'" data-am-ucheck>'+data[i].value+' </label>'
            }
            $("#rightModal").empty().append(html);
            userRightNow();
        }
    });
}

function userRightNow() {
    $.ajax({
        type: "post",
        url: ctx+ "/SupremeEvery/SupremeInfo/queryUserRight",
        dataType: "json",
        data:{backgroundNameNeed:$("#backgroundNameNeed").val()},
        success: function(data){
           for(var i=0;i<data.length;i++){
               $('input[name="checkboxmodel"][value="'+data[i]+'"]').prop('checked' ,true)
           }
        }
    });
}

function toPage() {
    var pageNum = $("#pageNum").val();
    if (pageNum) {
        $('#maintable').bootstrapTable('selectPage', parseInt(pageNum));
    }
};

//提交修改
$("#setting").unbind().click(function () {
    //定义一个數组
    $('input[name="checkbox"]:checked').each(function(){//遍历每一个名字为interest的复选框，其中选中的执行函數
        chk_value.push($(this).val());//将选中的值添加到數组chk_value中
    });

   if(!chk_value.length>0){
       clickautohide(17);
       return;
   };

    if($("#userId").val() == "" || $("#userId").val() == null || $("#userName").val() == null || $("#userName").val() == ""){
        clickautohide(16);
        return
    };

    if($("#userRight").val() == 1){
        clickautohide(29);
        return
    }

    //查詢賬號是否存在
    $.ajax({
        type: "post",
        url: ctx+ "/SupremeEvery/SupremeInfo/checkUserId",
        data: {userid:$("#userIdChangeNow").val()},
        dataType: "json",
        success: function(data){
            if(data.state == "success"){
                changeIdNow();
                $('#myModal1').modal('close');
            }else if(data.state == "failure"){
                clickautohide(3);
            }
        },
        error:function () {
            clickautohide(6);
        }
    });
});

$("#sendNo").unbind().click(function () {
    $.ajax({
        type: "post",
        url: ctx+ "/SupremeEvery/SupremeInfo/cancelUser",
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

function changeIdNow() {
    $.ajax({
        type: "post",
        url: ctx+ "/SupremeEvery/SupremeInfo/changeId",
        data: {userid:$("#userId").val(),changeid:$("#userIdChangeNow").val(),chk_value:chk_value.join(";")},
        dataType: "json",
        success: function(data){
            if(data.num =='success'){
                clickautohide(4);
                $('#myModal1').modal('close');
                var queryInf = TableInit(languageNow);
                queryInf.Init();
            }else if(data.num == "failure"){
                clickautohide(18);
            }
        },
        error:function () {
            clickautohide(6);
        }
    });
}

$("#initializePass").unbind().click(function () {
    var content = '確定初始化密碼嗎？';
    var contentDetail = '提交後將重置用戶密碼为初始密碼。';
    if (languageNow == 0){
        content = '確定初始化密碼嗎？';
        contentDetail = '提交後將重置用戶密碼为初始密碼。';
    } else if(languageNow == 1){
        content = 'Determine the initialization password？';
        contentDetail = 'After submitting, the user password will be reset to the initial password。';
    }
    zeroModal.confirm({
        content: content,
        contentDetail: contentDetail,
        okFn: function() {
            $.ajax({
                type: "post",
                url: ctx+ "/SupremeEvery/SupremeInfo/changePassToDefault",
                data: {needBackName:$("#needBackName").val()},
                dataType: "json",
                success: function(data){
                    if(data.status == "success"){
                        clickautohide(28);
                        $('#myModal').modal('close');
                    }
                }
            });
        },
        cancelFn: function() {
        }
    });
});


$("#closedAccount").unbind().click(function () {
    $.ajax({
        type: "post",
        url: ctx+ "/SupremeEvery/SupremeInfo/kickUser",
        data: {userid:$("#useridNeed").val(),backgroundNameNeed:$("#backgroundNameNeed").val()},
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
        url: ctx+ "/SupremeEvery/SupremeInfo/openUser",
        data: {userid:$("#useridNeed").val(),backgroundNameNeed:$("#backgroundNameNeed").val()},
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

//管理按钮
function AddFunctionAlty(value,row,index) {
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
        case 13:
            tip = prompt[12];
            break;
        case 14:
            tip = prompt[13];
            break;
        case 15:
            tip = prompt[14];
            break;
        case 16:
            tip = prompt[15];
            break;
        case 17:
            tip = prompt[16];
            break;
        case 18:
            tip = prompt[17];
            break;
        case 19:
            tip = prompt[18];
            break;
        case 20:
            tip = prompt[19];
            break;
        case 21:
            tip = prompt[20];
            break;
        case 22:
            tip = prompt[21];
            break;
        case 23:
            tip = prompt[22];
            break;
        case 24:
            tip = prompt[23];
            break;
        case 25:
            tip = prompt[24];
            break;
        case 26:
            tip = prompt[25];
            break;
        case 27:
            tip = prompt[26];
            break;
        case 28:
            tip = prompt[27];
            break;
        case 29:
            tip = prompt[28];
            break;
    }
    ZENG.msgbox.show(tip, i, 3000);
}

//状态判断
window.operateEvents = {
    "click #manager":function(e,value,row,index){
        $("#transFerCoinBtn").attr("disabled",false);
        $("#transferSubm").attr("disabled",false);
        $("#NickNameShow").val("");
        $("#useridShow").val("");
        $("#useridNeed").val("");
        $("#backgroundNameNeed").val("");
        $("#totalCoinShow").val("");
        $("#NetGameScoreShow").val("");
        $("#needid").val("");
        $("#newNickName").val("");
        $("#fixval").html("");
        $("#fixval").hide();
        $("#transferCoin").val("");
        $("#coinWord").val("");
        $("#needBackName").val("");
        if (languageNow==0) {
            $("#NickNameShow").val("暱稱: " + row.nickName);
            $("#useridShow").val("ID: " + row.userId);
            $("#useridNeed").val(row.userId);
            $("#backgroundNameNeed").val(row.accounts);
            $("#totalCoinShow").val("總金幣: " + row.totalScore);
            $("#NetGameScoreShow").val("差异: " + row.earn);
            $("#needid").val(row.needid);
            $("#needBackName").val(row.accounts);

            var status = "状态: ";
            if (row.MemberOrder >= 10) {
                status += "代理商";
                $("#userIdChange").attr("disabled", true);
                $("#sendNo").removeClass("hide");
                $("#send").addClass("hide");
            } else if (row.MemberOrder == 0) {
                status += "普通";
                $("#userIdChange").attr("disabled", false);
                $("#sendNo").addClass("hide");
                $("#send").removeClass("hide");
            }
            if (row.BanUser == 0) {
                status += "/正常";
            } else if (row.BanUser == 1) {
                status += "/封号";
            }
            rightChooseModal();
            $("#status").val(status);
        }else if(languageNow == 1){
            $("#NickNameShow").val("Nick Name: " + row.nickName);
            $("#useridShow").val("ID: " + row.userId);
            $("#useridNeed").val(row.userId);
            $("#backgroundNameNeed").val(row.accounts);
            $("#totalCoinShow").val("Total Score: " + row.totalScore);
            $("#NetGameScoreShow").val("Win/Loss: " + row.earn);
            $("#needid").val(row.needid);
            $("#needBackName").val(row.accounts);

            var status = "Status: ";
            if (row.MemberOrder == 5) {
                status += "Agent";
                $("#userIdChange").attr("disabled", true);
                $("#sendNo").removeClass("hide");
                $("#send").addClass("hide");
            } else if (row.MemberOrder == 0) {
                status += "Normal";
                $("#userIdChange").attr("disabled", false);
                $("#sendNo").addClass("hide");
                $("#send").removeClass("hide");
            }
            if (row.BanUser == 0) {
                status += "/Normal";
            } else if (row.BanUser == 1) {
                status += "/Banned";
            }
            rightChooseModal();
            $("#status").val(status);
        }
    }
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

$("#createNew").unbind().click(function () {
    $("#passwordMakeSure").removeClass("redpage");
    $("#password").removeClass("redpage");
    $("#passwordMakeSure").removeClass("greenpage");
    $("#password").removeClass("greenpage");
    rightChoose();
    $("#userName").val("");
    $("#password").val("");
    $("#userId").val("");
    $("#userIdChangeNow").val("");
    $("#passwordMakeSure").val("");
    chk_value = [];
    $("#myModal1").modal();
});

$("#settingRight").unbind().click(function () {
    var cbvalue = [];
    //定义一个數组
    $('input[name="checkboxmodel"]:checked').each(function(){//遍历每一个名字为interest的复选框，其中选中的执行函數
        cbvalue.push($(this).val());//将选中的值添加到數组chk_value中
    });

    if(!cbvalue.length>0){
        clickautohide(17);
        return;
    };

    $.ajax({
        type: "post",
        url: ctx+ "/SupremeEvery/SupremeInfo/modifyRight",
        dataType: "json",
        data:{cbvalue:cbvalue.join(";"),backgroundNameNeed:$("#backgroundNameNeed").val(),needid:$("#needid").val()},
        success: function(data){
            clickautohide(19);
            $('#myModal').modal('close');
        }
    });
});

$('#userId').bind('input propertychange', function() {
    $.ajax({
        type: "post",
        url: ctx+ "/SupremeEvery/SupremeInfo/findUserName",
        data: {userid:$("#userId").val()},
        dataType: "json",
        success: function(data){
            if(!data){
                $("#userName").val("");
            }else {
                $("#userName").val(data.NickName);
            }
        },
        error:function () {
            $("#userName").val("");
        }
    });
});

$('#userId').bind('input propertychange', function() {
    $.ajax({
        type: "post",
        url: ctx+ "/SupremeEvery/SupremeInfo/checkUserRight",
        data: {userid:$("#userId").val()},
        dataType: "json",
        success: function(data){
            $("#userRight").val(data.UserRight);
        },
        error:function () {
            $("#userRight").val("");
        }
    });
});

//批量轉賬
$("#first").unbind().click(function () {
    for(var i=1; i <= $("#idNum").val();i++){
        $("#transferCoinBatch"+i).val(parseInt(($("#transferCoinBatch"+i).val()==null||$("#transferCoinBatch"+i).val()=="")?0:$("#transferCoinBatch"+i).val())+10000000);
    }
});
$("#secoend").unbind().click(function () {
    for(var i=1; i <= $("#idNum").val();i++){
        $("#transferCoinBatch"+i).val(parseInt(($("#transferCoinBatch"+i).val()==null||$("#transferCoinBatch"+i).val()=="")?0:$("#transferCoinBatch"+i).val())+50000000);
    }
});
$("#third").unbind().click(function () {
    for(var i=1; i <= $("#idNum").val();i++){
        $("#transferCoinBatch"+i).val(parseInt(($("#transferCoinBatch"+i).val()==null||$("#transferCoinBatch"+i).val()=="")?0:$("#transferCoinBatch"+i).val())+100000000);
    }
});
$("#fourth").unbind().click(function () {
    for(var i=1; i <= $("#idNum").val();i++){
        $("#transferCoinBatch"+i).val(parseInt(($("#transferCoinBatch"+i).val()==null||$("#transferCoinBatch"+i).val()=="")?0:$("#transferCoinBatch"+i).val())+500000000);
    }
});

$("#resetNum").unbind().click(function () {
    for(var i=1; i <= $("#idNum").val();i++){
        $("#transferCoinBatch"+i).val("")
    }
});

//单个轉賬
$("#firstSingle").unbind().click(function () {
    $("#transferCoin").val(parseInt(($("#transferCoin").val()==null||$("#transferCoin").val()=="")?0:$("#transferCoin").val())+10000000);
    Edit1Change();
    showNum();
});
$("#secoendSingle").unbind().click(function () {
    $("#transferCoin").val(parseInt(($("#transferCoin").val()==null||$("#transferCoin").val()=="")?0:$("#transferCoin").val())+50000000);
    Edit1Change();
    showNum();
});
$("#thirdSingle").unbind().click(function () {
    $("#transferCoin").val(parseInt(($("#transferCoin").val()==null||$("#transferCoin").val()=="")?0:$("#transferCoin").val())+100000000);
    Edit1Change();
    showNum();
});
$("#fourthSingle").unbind().click(function () {
    $("#transferCoin").val(parseInt(($("#transferCoin").val()==null||$("#transferCoin").val()=="")?0:$("#transferCoin").val())+500000000);
    Edit1Change();
    showNum();
});

$("#resetNumSingle").unbind().click(function () {
    $("#transferCoin").val("");
    $("#fixval").html("");
    $("#fixval").hide();
    $("#coinWord").val("");
});

$("#createNewUser").unbind().click(function () {
    idNum ++;
    var html = "";
    html += '<div class="row new-create" style="margin-top:15px">'+
        '<div class="form-group">'+
        '<div class="col-sm-1"></div>'+
        '<div class="col-sm-7">'+
        '<input id="transferCoinBatch'+idNum+'" name="transferCoinBatch'+idNum+'" class="form-control fang" type="text" placeholder="轉賬金额" />'+
        '</div>'+
        '<div class="col-sm-3">'+
        '<input id="transferId'+idNum+'" name="transferId'+idNum+'" class="form-control fang" type="text" placeholder="被轉賬人ID" />'+
        '</div>'+
        '<div class="col-sm-1">'+
        '</div>'+
        '</div></div>';
    $("#extend").after(html);
    $("#idNum").val(idNum);
});

$("#transferSubm").unbind().click(function () {
    var te= /^[1-9]\d*$/;
    for(var i=1;i<= $("#idNum").val().length;i++ ){
        if (!te.test($("#transferCoinBatch"+i).val())){
            clickautohide(22);
            return;
        }
        if (!te.test($("#transferId"+i).val())){
            clickautohide(23);
            return;
        }else if($("#transferId"+i).val().length>=9){
            clickautohide(24);
            return;
        }
    }
    $("#formData").submit();
    $("#transferSubm").attr("disabled",true);
});


$("#modifyNickName").unbind().click(function () {
    if($("#newNickName").val() == null || $("#newNickName").val() == ""){
        clickautohide(26);
        return;
    }

    $.ajax({
        type: "post",
        url: ctx+ "/SupremeEvery/SupremeInfo/modifyNickName",
        data: { userId:$("#useridNeed").val(),newNickName:$("#newNickName").val()},
        dataType: "json",
        success: function(data){
            if(data.stutas == "success"){
                clickautohide(12);
            }else if(data.stutas == "have"){
                clickautohide(25);
            }
        }
    });
});

$("#transferBatch").unbind().click(function () {
    $(".new-create").remove();
    $("#transferCoinBatch1").val("");
    $("#transferId").val("");
    $("#idNum").val("1");
    idNum = 1;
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

function showData() {
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/SupremeEvery/SupremeInfo/showData",
        success: function (result) {
            $("#currentGold").val(changeNumDateFormat((result.InsureScore==null||result.InsureScore=="")?0:result.InsureScore));
        }
    });
}

var TableInit = function (language) {
    //0繁体中文,1英语
    var title=[];
    if (language == 0){
        $("#userIdQuery").attr("placeholder","代理ID");
        $("#begindate").attr("placeholder","開始日期");
        $("#enddate").attr("placeholder","結束日期");
        $("#query").html("查詢");
        $("#reset").html("重置");
        $("#createNew").html("新增代理");
        $("#newNickName").attr("placeholder","輸入靓号");
        $("#modifyNickName").html("修改靓号");
        $("#initializePass").html("初始化用戶登錄密碼");
        $("#sendNo").html("取消代理");
        $("#closedAccount").html("封号");
        $("#openAccount").html("解封");
        $("#userId").attr("placeholder","当前玩家ID");
        $("#userName").attr("placeholder","玩家暱稱");
        $("#userIdChangeNow").attr("placeholder","新設靚號ID");
        $("#setting").attr("placeholder","新建代理");
        $("#createNewUser").attr("placeholder","新增用戶");

        $(".EN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis")
        })
        title= ['代理ID','暱稱','賬號','總金幣','轉出','轉入','差異','最後登錄時間','註冊時間','操作','权限']
    }else if(language == 1){
        $("#userIdQuery").attr("placeholder","Agent ID");
        $("#begindate").attr("placeholder","Start Date");
        $("#enddate").attr("placeholder","End Date");
        $("#query").html("Inquire");
        $("#reset").html("Reset");
        $("#createNew").html("Create Agent");
        $("#newNickName").attr("placeholder","Enter Nickname");
        $("#modifyNickName").html("Modify Nick Name");
        $("#initializePass").html("Initialize User Login Password");
        $("#sendNo").html("Cancel Agent");
        $("#closedAccount").html("Block Account");
        $("#openAccount").html("Unblock");
        $("#userId").attr("placeholder","Current User ID");
        $("#userName").attr("placeholder","Nick Name");
        $("#userIdChangeNow").attr("placeholder","New Pretty ID");
        $("#setting").attr("placeholder","Create Agent");
        $("#createNewUser").attr("placeholder","Create Novice");

        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })
        title= ['Agent ID','Nick Name','Background Account','Total Score','Sell Score','Buy Score','Diference','Last Login Time','Registration Time','Operating','reight']
    }
    var oTableInit = new Object(title);
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/SupremeEvery/SupremeInfo/getSupremeEvery',         //請求后台的URL（*）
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
            height: 650,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "userid",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            rowStyle: function (row, index) {
                var style = "";
                if(row.BanUser == 1){
                    style='danger';
                }
                return { classes: style }
            },
            columns: [ {
                field: 'userId',
                title: title[0],
                align: 'center'
            },{
                field: 'useridNeed',
                title: title[0],
                align: 'center'
            },{
                field: 'MemberOrder',
                title: title[10],
                align: 'center'
            },  {
                field: 'nickName',
                title: title[1],
                align: 'center'
            }, {
                field: 'accounts',
                title: title[2],
                align: 'center'
            },{
                field: 'totalScore',
                title: title[3],
                sortable : true,
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            },{
                field: 'sellScore',
                title: title[4],
                sortable : true,
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle:{
                    css:{"color":"#8756d6"}
                }
            }, {
                field: 'buyScore',
                title: title[5],
                sortable : true,
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle:{
                    css:{"color":"#bd0000"}
                }
            },{
                field: 'earn',
                title: title[6],
                sortable : true,
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle :function (value, row, index) {
                    if(value >=0){
                        return {
                            css:{"color":"#28a200","font-size":"18px"}
                        }
                    }else if(value < 0){
                        return {
                            css:{"color":"#7500b3","font-size":"18px"}
                        }
                    }
                },
            },{
                field: 'lastLogonDate',
                title: title[7],
                sortable : true,
                align: 'center',
                formatter: function (value, row, index) {
                    return changeDateFormat(value)
                }
            },{
                field: 'registerDate',
                title: title[8],
                sortable : true,
                align: 'center',
                formatter: function (value, row, index) {
                    return changeDateFormat(value)
                }
            },{
                field: 'button',
                title: title[9],
                align: 'center',
                events:operateEvents,
                formatter:AddFunctionAlty
            }]
        });
        $('#maintable').bootstrapTable('hideColumn', 'BanUser');
        $('#maintable').bootstrapTable('hideColumn', 'needid');
    };

    //得到查詢的参數
    oTableInit.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            PageSize: params.limit,   //页面大小
            PageIndex: params.offset,  //页码
            begindate:$("#begindate").val(),
            enddate:$("#enddate").val(),
            sortOrder: params.order,//排序
            sortName:params.sort,//排序字段
            userIdQuery:$("#userIdQuery").val()//用戶id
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