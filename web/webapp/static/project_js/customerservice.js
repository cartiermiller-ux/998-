$(function () {
    $('#mySwitch input').bootstrapSwitch('state',true);
    showData();
    queryConfigure();
});

// $("#sendmessage").unbind().click(function () {
//     $.ajax({
//         type: "POST",  //提交方式
//         url: ctx + "/customerservice/customer/sendMessage",
//         data:{message:$("#message").val()},
//         success: function (result) {
//
//         }
//     });
// })

function showData() {
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/customerservice/customer/getCustomerService",
        success: function (result) {
            $("#customerServiceId").val(result.customerServiceId);
            $("#customerQQ").val(result.customerQQ);
            $("#customerWeixin").val(result.customerWeixin);
            $("#customerPhone").val(result.customerPhone);
        }
    });
}

$("#customerQQModifySure").unbind().click(function () {
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/customerservice/customer/customerQQModify",
        data:{customerServiceId:$("#customerServiceId").val(),customerQQModify:$("#customerQQModify").val()},
        success: function (result) {
            $("#customerQQModify").val("");
            clickautohide(2);
            showData();
        }
    });
});

$("#customerWeixinModifySure").unbind().click(function () {
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/customerservice/customer/customerWeixinModify",
        data:{customerServiceId:$("#customerServiceId").val(),customerWeixinModify:$("#customerWeixinModify").val()},
        success: function (result) {
            $("#customerWeixinModify").val("");
            clickautohide(2);
            showData();
        }
    });
});

$("#customerPhoneModifySure").unbind().click(function () {
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/customerservice/customer/customerPhoneModify",
        data:{customerServiceId:$("#customerServiceId").val(),customerPhoneModify:$("#customerPhoneModify").val()},
        success: function (result) {
            $("#customerPhoneModify").val("");
            clickautohide(2);
            showData();
        }
    });
});


//提示消息
function clickautohide(i){
    var tip = "";
    switch(i){
        case 2:
            tip = "修改成功!";
            break;
    }
    ZENG.msgbox.show(tip, i, 3000);
}

function queryConfigure(){
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/customerservice/customer/queryRankingList",
        success: function (result) {
            if(result.StatusValue == "0"){
                $('#mySwitch input').bootstrapSwitch('state',true);
            }else if(result.StatusValue == "1"){
                $('#mySwitch input').bootstrapSwitch('state',false);
            }
        }
    });
};

$('#mySwitch input').on('switchChange.bootstrapSwitch', function (event,state) {
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/customerservice/customer/rankingList",
        data:{ state:state},
        success: function (result) {
            clickautohide(2);
        }
    });
});

