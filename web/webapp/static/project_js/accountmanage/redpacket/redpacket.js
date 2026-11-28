var languageNow = 0;
var exRate = 0;
var decimal = 0;
var prompt = [];
$(function () {
    $('input:radio[name="redType"]').change(function () {
        if ($("#one").is(":checked")) {
            $("#touser").attr("disabled",false);
            $("#limitArea").hide();
        }else {
            $("#touser").attr("disabled",true);
            $("#touser").val("");
            $("#userAlert").val("");
            $("#limitArea").show();
        }
    });

    $.ajax({
        type: "post",
        url: ctx+ "/redpacket/RedPacket/language",
        dataType: "json",
        success: function(data){
            languageNow = data.language;
            exRate = data.exRate;
            decimal = data.decimal;
            var htmlSelect = "";
            var typeSelect = "";
            if (languageNow == 0){
                $("#one").html("指定發放");
                $("#all").html("全局發放");

                $("#title").attr("placeholder","繁體内容");
                $("#title-en").attr("placeholder","英文内容");
                $("#touser").attr("placeholder","指定贈送玩家");
                $("#totalAmount").attr("placeholder","縂金額");
                $("#num").attr("placeholder","總數量");
                $("#limitAmount").attr("placeholder","單個紅包限額");
                $("#comfirm").html("確定");
                $(".EN").each(function () {
                    $(this).removeClass("language-dis").addClass("language-dis")
                })

                $(".CN").each(function () {
                    $(this).removeClass("language-dis")
                })

                prompt = ['請以英文(,)分割多個ID!','內容不能為空!','請輸正整數!','請輸入大於零的數字(最多保留兩位小數)!','發送成功!',
                    '發送失敗!','紅包金額大於代理擁有金額!','紅包限額小於發送紅包平均值!','發送的某個賬號有誤或不存在!']

                htmlSelect += '<option value="0">不限</option>';
                

                typeSelect += '<option value="0">定額</option>';
                typeSelect += '<option value="1">隨機</option>';
            }else if(languageNow == 1){
                $("#one").html("Designated Send");
                $("#all").html("All Send");

                $("#title").attr("placeholder","Traditional content");
                $("#title-en").attr("placeholder","English content");
                $("#touser").attr("placeholder","Designated User");
                $("#totalAmount").attr("placeholder","Total Score");
                $("#num").attr("placeholder","Total");
                $("#limitAmount").attr("placeholder","Single Angpow limit");
                $("#comfirm").html("Confirm");

                $(".EN").each(function () {
                    $(this).removeClass("language-dis")
                })

                $(".CN").each(function () {
                    $(this).removeClass("language-dis").addClass("language-dis")
                })

                htmlSelect += '<option value="0">Unlimited</option>';
                htmlSelect += '<option value="1">Recharge</option>';

                typeSelect += '<option value="0">Quota</option>';
                typeSelect += '<option value="1">Random</option>';

                prompt = ['Please divide multiple IDs in English (,)!','The content can not be blank!','Please enter a positive integer!','Please enter a number greater than zero (up to two decimal places)!','Sent successfully!',
                    'Sent failure!','The red envelope amount is greater than the agent ownership amount!','Red envelope limit is less than the average value of the red envelope!','An account sent is incorrect or does not exist!']
            }
            $("#condition").empty().append(htmlSelect);
            $("#sendType").empty().append(typeSelect);
        }
    });

    $("#comfirm").unbind().click(function () {
        if ($("#touser").val().length > 14){
            if ($("#touser").val().indexOf(",") == -1){
                clickautohide(1);
                $("#touser").focus();
                return;
            }
        }
        if ($("#title").val() == ""){
            clickautohide(2);
            $("#title").focus();
            return;
        }
        if ($("#title-en").val() == ""){
            clickautohide(2);
            $("#title-en").focus();
            return;
        }

        var te= /^[+]?(([0-9]\d*[.]?)|(0.))(\d{0,2})?$/;
        if (!te.test($("#totalAmount").val())){
            clickautohide(4);
            $("#totalAmount").focus();
            return;
        }

        var teN= /^[1-9]+[0-9]*]*$/;
        if (!teN.test($("#num").val())){
            clickautohide(3);
            $("#num").focus();
            return;
        }

        if ($('#sendType option:selected').val() == 0){
            $("#limitAmount").val(Math.ceil($("#totalAmount").val()/$("#num").val()));
        }

        if (Number($("#limitAmount").val()) < Number($("#totalAmount").val()/$("#num").val())){
            clickautohide(9);
            $("#limitAmount").focus();
            return;
        }

        if (!te.test($("#limitAmount").val())){
            clickautohide(4);
            $("#limitAmount").focus();
            return;
        }

        $.ajax({
            type: "POST",  //提交方式
            url: ctx + "/redpacket/RedPacket/saveRedPacket",//路径
            data: {areaType:$('input:radio[name="redType"]:checked').val(),userList:$("#touser").val(),title:$("#title").val(),
                titleEN:$("#title-en").val(),amount:$("#totalAmount").val(),number:$("#num").val(),condition:$('#condition option:selected').val(),
                limitAmount:$("#limitAmount").val(),sendType:$('#sendType option:selected').val()},
            success: function (result) {
                if (result == 100){
                    clickautohide(10);
                    $("#touser").focus();
                } else if (result == 101){
                    clickautohide(8);
                }else {
                    clickautohide(6);
                    $("#touser").val("");
                    $("#title").val("");
                    $("#title-en").val("");
                    $("#totalAmount").val("");
                    $("#num").val("");
                    $("#condition").val("");
                    $("#limitAmount").val("");
                }
            },
            error:function(){
                clickautohide(7);
            }
        })
    });

    $('#num').bind('input propertychange', function() {
        var totalAmount = $("#totalAmount").val();
        var num = $("#num").val();
        $("#limitAmount").attr("placeholder", "≥"+(totalAmount/num).toFixed(decimal));
    });

    $('#touser').bind('input propertychange', function() {
        var users = $('#touser').val();
        if (users.indexOf("，") != -1){
            if (languageNow == 0){
                $("#userAlert").html("***分割符有誤***");
            } else {
                $("#userAlert").html("***The separator is incorrect***");
            }
        }else {
            $("#userAlert").html("");
        }
        if (users[users.length-1] == ","){
            users = users.substring(0,users.length-1);
            console.log(users);
        }
        if (users != ""){
            if (users.indexOf(",") != -1){
                $("#num").val(users.split(",").length);
                $("#sendType-hide").show();
            }else {
                $("#num").val(1);
                $("#sendType-hide").hide();
            }
        }else {
            $("#sendType-hide").show();
        }
    });

    $("#touser").blur(function(){
        $.ajax({
            type: "post",
            url: ctx+ "/redpacket/RedPacket/checkUsersInfo",
            dataType: "json",
            data: {userList:$("#touser").val()},
            success: function(result){
                if (result == 100){
                    if (languageNow == 0){
                        $("#userAlert").html("***發送的某個賬號有誤或不存在!***");
                    } else {
                        $("#userAlert").html("***An account sent is incorrect or does not exist!***");
                    }
                    $("#touser").focus();
                }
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
            case 6:
                tip = prompt[4];
                break;
            case 7:
                tip = prompt[5];
                break;
            case 8:
                tip = prompt[6];
                break;
            case 9:
                tip = prompt[7];
                break;
            case 10:
                tip = prompt[8];
                break;
        }
        ZENG.msgbox.show(tip, i, 3000);
    }
});