/*红色条为封号玩家,绿色为至尊玩家*/
$(function () {
    //1.初始化Table
    var oTable = new TableInit();
    oTable.Init();

});
//查詢
$("#query").unbind().click(function () {
    var queryInfo = TableInit();
    queryInfo.Init();
});

//重置查詢框
$("#reset").unbind().click(function () {
    $("#userid").val("");
    $("#NickName").val("");
    $("#registerDateBegin").val("");
    $("#registerDateEnd").val("");
    $("#isCustomer").val("0");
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
                var oTable = new TableInit();
                oTable.Init();
            }else if(data.stutas == "have"){
                clickautohide(19);
            }
        }
    });
});

DatetimeBegin();
function DatetimeBegin() {
    $('#datetimepicker1').datetimepicker({
        language: 'zh-CN',//显示中文
        format: 'yyyy-mm-dd',//显示格式
        minView: "month",//設置只显示到月份
        initialDate: new Date(),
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
};

DatetimeEnd();
function DatetimeEnd() {
    $('#datetimepicker2').datetimepicker({
        language: 'zh-CN',//显示中文
        format: 'yyyy-mm-dd',//显示格式
        minView: "month",//設置只显示到月份
        initialDate: new Date(),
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
};

DatetimeSearch();
function DatetimeSearch() {
    $('#datetimepicker3').datetimepicker({
        language: 'zh-CN',//显示中文
        format: 'yyyy-mm-dd',//显示格式
        minView: "month",//設置只显示到月份
        initialDate: new Date(),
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
};

DatetimeSearch();
function DatetimeSearch() {
    $('#datetimepicker3').datetimepicker({
        language: 'zh-CN',//显示中文
        format: 'yyyy-mm-dd',//显示格式
        minView: "month",//設置只显示到月份
        initialDate: new Date(),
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
};



//管理按钮
function AddFunctionAltyButton(value,row,index) {
    return[
        '<button id="manager" class="btn btn-primary" data-am-modal="{target: \'#myModal\', closeViaDimmer: 0}" type="button" >管理</button>'
    ].join("")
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

        $("#NickNameShow").val("暱稱: "+row.NickName);
        $("#useridShow").val("ID: "+row.UserId);
        $("#useridNeed").val(row.UserId);
        $("#totalCoinShow").val("總金幣: "+row.totalCoin);
        $("#NetGameScoreShow").val("輸贏情況: "+row.NetGameScore);
        $("#totalCoinShowNeed").val(row.totalCoin);
        $("#NetGameScoreShowNeed").val(row.NetGameScore);
        if(row.IsVisitor == 0 ){
            $("#initializePassBtn").removeClass("hide");
        }else if(row.IsVisitor == 1){
            $("#initializePassBtn").addClass("hide");
        }
        $("#transferCoin").val("");
        $("#userIdChange").val("");

        var status = "狀態: ";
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
        if(row.BanUser == 0){
            status += "/正常";
        }else if(row.BanUser == 1){
            status += "/封號";
        }
        $("#status").val(status);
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

        $("#useridNShow").val(row.UserId);
        $("#NickNameNShow").val(row.NickName);
        $("#AccountsShow").val(row.Accounts);
        $("#totalCoinNShow").val(row.totalCoin);
        $("#NetGameScoreNShow").val(row.NetGameScore);
        $("#BuyScoreNShow").val(row.BuyScore);
        $("#SellScoreNShow").val(row.SellScore);
        $("#userScoreN").val(row.Score);
        $("#InsureScoreNShow").val(row.InsureScore);
        $("#RegisterDateNShow").val(changeDateFormat(row.RegisterDate));
        $("#LastLogonDateNShow").val(changeDateFormat(row.LastLogonDate));
        $("#UserStatusNeed").val(row.UserStatus);
        $("#IsVisitorNeed").val(row.IsVisitor);
        $("#NewPro").val(row.NewPro);
        $("#NewScore").val(row.NewScore);


        if(row.probability==0){
            $("#cProbability").val(row.cProbability);
        }else {
            $("#cProbability").val(row.cProbability);
        }

        $("#cScore").val(row.cScore);

        var AccountStatus = "";
        if(row.UserStatus!=10 && row.IsVisitor==0){
            AccountStatus = "正式用戶";
        }else if(row.UserStatus!=10 && row.IsVisitor==1){
            AccountStatus = "遊客";
        }else if(row.UserStatus == 10){
            AccountStatus = "至尊用戶";
        }
        $("#nowStatus").val(AccountStatus);
        $("#AccountStatusNNeed").val(row.BanUser);

        if(row.BanUser==0){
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
        $("#AccountStatusN").val(AccountStatus);
        FinishControl(row.UserId);


        $.ajax({
            type: "post",
            url: ctx+ "/usergold/userScoreInfo/queryAssociation",
            dataType: "json",
            data:{userId:$("#useridNShow").val()},
            success: function(data){
                $("#NetGameScoreShow2").val(data.totalWinScore);
                $("#TodayNetGameScore").val(data.userTodayNetScore);
                $("#nowStatus").val(data.onlineStatus);
                var queryIn5 = TableInit5(data.AssociationInfo);
                queryIn5.Init();
            }
        });
    }
}

//提示消息
function clickautohide(i){
    var tip = "";
    switch(i){
        case 1:
            tip = "非法字符,請輸入-1000~1000的整數!";
            break;
        case 2:
            tip = "未輸入作弊率！";
            break;
        case 3:
            tip = "未輸入作弊分數！";
            break;
        case 4:
            tip = "非法字符,請輸入正整數!";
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
        case 15:
            tip = "不能给自己轉賬!";
            break;
        case 16:
            tip = "轉賬成功!";
            break;
        // case 17:
        //     tip = "内容不能超过10字!";
        //     break;
        // case 18:
        //     tip = "點控理由不能为空!";
        //     break;
        case 19:
            tip = "暱稱已存在請重新輸入!";
            break;
        case 20:
            tip = "請選擇用戶!";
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
                var queryI = TableInit();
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
                var queryInf = TableInit();
                queryInf.Init();
            }
        },
        error:function () {
            clickautohide(6);
        }
    });
}

$("#closedAccount").unbind().click(function () {
    $.ajax({
        type: "post",
        url: ctx+ "/usergold/userScoreInfo/kickUser",
        data: {userid:$("#useridNeed").val()},
        dataType: "json",
        success: function(data){
            if(data.state == "success") {
                clickautohide(5);
                var queryIn = TableInit();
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
            var queryIn = TableInit();
            queryIn.Init();
        },
        error:function () {
            clickautohide(6);
        }
    });
});

// $("#addWhite").unbind().click(function () {
//     //判断为正整數
//     var te= /^[1-9]+[0-9]*]*$/;
//     if (!te.test($("#addWhiteNum").val())){
//         clickautohide(1);
//         return;
//     }
//
//     //判断不为空
//     if($("#addWhiteNum").val() == null || $("#addWhiteNum").val() ==""){
//         $("#addWhiteNum").focus();
//         clickautohide(2);
//         return;
//     }
//
//     $.ajax({
//         type: "post",
//         url: ctx+ "/usergold/userScoreInfo/setWhite",
//         data: {ctrScore:$("#addWhiteNum").val(),userId:$("#useridNeed").val(),totalCoinShowNeed:$("#totalCoinShowNeed").val(),NetGameScoreShowNeed:$("#NetGameScoreShowNeed").val()},
//         dataType: "json",
//         success: function(data){
//             clickautohide(10);
//             $('#myModal').modal('close');
//             var oTable = new TableInit();
//             oTable.Init();
//         }
//     });
// });

$("#initializePass").click(function () {
    zeroModal.confirm({
        content: '確定初始化密碼嗎？',
        contentDetail: '提交後将重置用戶密碼为初始密碼。',
        okFn: function() {
            $.ajax({
                type: "post",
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

// $("#addBlack").unbind().click(function () {
//     //判断为正整數
//     var te= /^[1-9]+[0-9]*]*$/;
//     if (!te.test($("#addBlackNum").val())){
//         clickautohide(1);
//         return;
//     }
//
//     //判断不为空
//     if($("#addBlackNum").val() == null || $("#addBlackNum").val() ==""){
//         $("#addBlackNum").focus();
//         clickautohide(2);
//         return;
//     }
//
//     $.ajax({
//         type: "post",
//         url: ctx+ "/usergold/userScoreInfo/setBlack",
//         data: {ctrScore:$("#addBlackNum").val(),userId:$("#useridNeed").val(),totalCoinShowNeed:$("#totalCoinShowNeed").val(),NetGameScoreShowNeed:$("#NetGameScoreShowNeed").val()},
//         dataType: "json",
//         success: function(data){
//             clickautohide(10);
//             $('#myModal').modal('close');
//             var oTable = new TableInit();
//             oTable.Init();
//         }
//     });
// });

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

    //判断为整數
    var teScore= /^-?[0-9]\d*$/;
    if (!teScore.test($("#setScoreNum").val())){
        clickautohide(1);
        return;
    }

    // //判断點控内容是否为空
    // if($("#setDescription").val() == "" && $("#setDescription").val() == ""){
    //     clickautohide(18);
    //     return;


    // if($("#setDescription").val().length > 10 ){
    //     clickautohide(17);
    //     return;
    // }

    $.ajax({
        type: "post",
        url: ctx+ "/usergold/userScoreInfo/setProbability",
        data: {cProbability:$("#setProbabilityNum").val(),UserId:$("#useridNeed").val(),ctrScore:$("#setScoreNum").val(),description:$("#setDescription").val(),totalCoinShowNeed:$("#totalCoinShowNeed").val(),NetGameScoreShowNeed:$("#NetGameScoreShowNeed").val(),NewUser:"1"},
        dataType: "json",
        success: function(data){
            if(data.state == "success"){
                clickautohide(10);
                $('#myModal').modal('close');
                $("#setProbabilityNum").val("");
                $("#setScoreNum").val("");
                $("#setDescription").val("");
                var oTable = new TableInit();
                oTable.Init();
            }
        },
        error:function () {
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

var TableInit = function () {
    var oTableInit = new Object();
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/usergold/userScoreInfo/getUserInfoWin',         //請求后台的URL（*）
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
            // height: 550,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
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
                // else if(row.IsVisitor == 1){
                //     style='primery';
                // }
                return { classes: style }
            },
            columns: [ {
                field: 'UserId',
                title: '玩家ID',
                align: 'center'
            }, {
                field: 'NickName',
                title: '玩家暱稱',
                align: 'center',
                events:operateEvents,
                formatter:aFormatter
            }, {
                field: 'Accounts',
                title: '玩家賬號',
                align: 'center'
            },{
                field: 'Mobile',
                title: '玩家電話',
                align: 'center'
            } , {
                field: 'totalCoin',
                title: '總金幣',
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
                cellStyle:{
                    css:{"color":"#8756d6"}
                }
            }, {
                field: 'Score',
                title: '攜帶金幣',
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
                cellStyle:{
                    css:{"color":"#bd0000"}
                }
            }, {
                field: 'InsureScore',
                title: '銀行金幣',
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
                cellStyle:{
                    css:{"color":"#bd0000"}
                }
            }, {
                field: 'NetGameScore',
                title: '總輸贏',
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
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
            },{
                field: 'cScore',
                title: '作弊分數',
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
            },{
                field: 'cProbability',
                title: '作弊率',
                align: 'center',
            },{
                field: 'NewScore',
                title: '新手作弊分數',
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
            },{
                field: 'NewPro',
                title: '新手作弊率',
                align: 'center',
            },{
                field: 'BuyScore',
                title: '上分',
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
                cellStyle:{
                    css:{"color":"#8756d6"}
                }
            },{
                field: 'SellScore',
                title: '下分',
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
                cellStyle:{
                    css:{"color":"#bd0000"}
                }
            },{
                field: 'BanUser',
                title: '賬號狀態',
                align: 'center'
            },{
                field: 'IsVisitor',
                title: '正式賬號',
                align: 'center'
            },{
                field: 'LastLogonDate',
                title: '最後登錄時間',
                align: 'center',
                formatter: function (value, row, index) {
                    return changeDateFormat(value)
                }
            },{
                field: 'RegisterDate',
                title: '註冊時間',
                align: 'center',
                formatter: function (value, row, index) {
                    return changeDateFormat(value)
                }
            },{
                field: 'Description',
                title: '備 註',
                align: 'center'
            }, {
                field: 'button',
                title: '操作',
                align: 'center',
                events:operateEvents,
                formatter:AddFunctionAltyButton
            }
            ]
        });
        $('#maintable').bootstrapTable('hideColumn', 'Level');
        $('#maintable').bootstrapTable('hideColumn', 'BanUser');
        $('#maintable').bootstrapTable('hideColumn', 'IsVisitor');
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
            isCustomer:$("#isCustomer option:selected").val()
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



function aFormatter(value,row,index) {
    return[
        '<a id="managerN"  data-am-modal="{target: \'#myModalN\', closeViaDimmer: 0}" type="button" >'+value+'</a>'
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
    var oTable1 = new TableInit1();
    oTable1.Init();
});

//金幣變動
var TableInit1 = function () {
    var oTableInit1 = new Object();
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
                title: '時間',
                align: 'center',
                sortable : true
            }, {
                field: 'type',
                title: '類型',
                align: 'center',
                sortable : true
            }, {
                field: 'location',
                title: '位置',
                align: 'center',
                sortable : true
            }, {
                field: 'StartScore',
                title: '變化前',
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
            }, {
                field: 'endScore',
                title: '變化後',
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
            }, {
                field: 'changeScore',
                title: '變動值',
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
                cellStyle :function (value, row, index) {
                    if(value >=0){
                        return {
                            css:{"color":"#28a200"}
                        }
                    }else if(value < 0){
                        return {
                            css:{"color":"rgb(251, 0, 255)"}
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
    var queryInfo1 = TableInit1();
    queryInfo1.Init();
    $btn.button('reset');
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
                    var queryIn = TableInit();
                    queryIn.Init();
                    var AccountStatusNow = "";
                    if($("#UserStatusNeed").val() != 10 &&  $("#IsVisitorNeed").val() == 0){
                        AccountStatusNow = "正式用戶";
                    }else if($("#UserStatusNeed").val() !=10 && $("#IsVisitorNeed").val()== 1){
                        AccountStatusNow = "遊客";
                    }else if($("#UserStatusNeed").val() == 10){
                        AccountStatusNow = "至尊用戶";
                    }
                    $("#AccountStatusN").addClass("text-red");
                    $("#AccountStatusN").val(AccountStatusNow + "/封禁");
                    $("#KillModify").html("解封");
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
                var queryIn = TableInit();
                queryIn.Init();
                var AccountStatusNow = "";
                if($("#UserStatusNeed").val() != 10 &&  $("#IsVisitorNeed").val() == 0){
                    AccountStatusNow = "正式用戶";
                }else if($("#UserStatusNeed").val() !=10 && $("#IsVisitorNeed").val()== 1){
                    AccountStatusNow = "遊客";
                }else if($("#UserStatusNeed").val() == 10){
                    AccountStatusNow = "至尊用戶";
                }
                $("#AccountStatusN").removeClass("text-red");
                $("#AccountStatusN").val(AccountStatusNow + "/正常");
                $("#KillModify").html("封禁");
                $("#KillModify").removeClass("am-btn-success").addClass("am-btn-danger");
                $("#AccountStatusNNeed").val("0")
            },
            error:function () {
                clickautohide(6);
            }
        });
    }
});

//轉賬記錄
var TableInit2 = function () {
    var oTableInit2 = new Object();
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
                title: '轉賬人ID',
                align: "center",
                cellStyle :function (value, row, index) {
                    if(value == $("#useridNShow").val()){
                        return {
                            css:{"color":"blue","font-size":"18px"}
                        }
                    }else {
                        return {
                            css:{"color":"Black","font-size":"18px"}
                        }
                    }
                },
            }, {
                field: 'sourceGold',
                title: '轉賬人攜帶金幣',
                align: "center",
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            }, {
                field: 'sourceBank',
                title: '轉賬人銀行金幣',
                align: "center",
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            }, {
                field: 'targetUserId',
                title: '被轉人ID',
                align: "center",
                cellStyle :function (value, row, index) {
                    if(value == $("#useridNShow").val()){
                        return {
                            css:{"color":"blue","font-size":"18px"}
                        }
                    }else {
                        return {
                            css:{"color":"Black","font-size":"18px"}
                        }
                    }
                },
            }, {
                field: 'targetGold',
                title: '被轉人攜帶金幣',
                sortable : true,
                align: "center",
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            }, {
                field: 'targetBank',
                title: '被轉人銀行金幣',
                sortable : true,
                align: "center",
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            },{
                field: 'transferCoin',
                title: '變動金額',
                sortable : true,
                align: "center",
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
                cellStyle :function (value, row, index) {
                    return {
                        css:{"color":"#dd4c4c","font-size":"18px"}
                    }
                },
            },{
                field: 'writeTime',
                title: '操作日期',
                sortable : true,
                align: "center",
                formatter: function (value, row, index) {
                    return changeDateFormat(value)
                }
            },{
                field: 'type',
                title: '轉賬類型',
                align: "center",
                cellStyle:{
                    css:{"color":"blue"}
                }
            },{
                field: 'remark',
                title: '備註',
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
    var queryIn2 = TableInit2();
    queryIn2.Init();
});

//設置作弊率
$("#ProModify").unbind().click(function () {
    $("#setDescription").val("");
    $("#setProbabilityNum").val("");
    $("#setScoreNum").val("");
    $('#myModa4').modal('toggle');
    $("[name='userName']").html("");
    $("[name='userName']").html("玩家Id: "+ $("#useridShow").val()+ ", 玩家暱稱: " + $("#NickNameShow").val());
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

    if($("#setProbabilityNumN").val() < -1000 || $("#setProbabilityNumN").val() > 1000){
        clickautohide(1);
        return;
    }

    //判断为整數
    var teScore= /^-?[0-9]\d*$/;
    if (!teScore.test($("#setScoreNumN").val())){
        clickautohide(1);
        return;
    }

    //判断點控内容是否为空
    // if($("#setDescription").val() == "" && $("#setDescription").val() == ""){
    //     clickautohide(18);
    //     return;
    // }

    // if($("#setDescription").val().length > 10 ){
    //     clickautohide(17);
    //     return;
    // }

    $.ajax({
        type: "post",
        url: ctx+ "/usergold/userScoreInfo/setProbability",
        data: {cProbability:$("#setProbabilityNumN").val(),UserId:$("#useridNShow").val(),ctrScore:$("#setScoreNumN").val(),description:$("#setDescriptionN").val(),totalCoinShowNeed:$("#totalCoinNShow").val(),NetGameScoreShowNeed:$("#NetGameScoreNShow").val(),NewUser:$("#typeUser").val()},
        dataType: "json",
        success: function(data){
            if(data.state == "success"){
                clickautohide(10);
                $("#cProbability").val($("#setProbabilityNumN").val());
                $('#myModa4').modal('close');
                $("#setProbabilityNumN").val("");
                $("#setScoreNumN").val("");
                $("#setDescriptionN").val("");
                if($("#typeUser").val() == 1){
                    $("#cScore").val(data.CtrScore);
                }else if($("#typeUser").val() == 0){
                    $("#NewPro").val(data.NewScore)
                }
                var oTable = new TableInit();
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
                        var queryIn3 = TableInit3(data.controlInfo);
                        queryIn3.Init();

                        var queryIn4 = TableInit4(data.controlFinish);
                        queryIn4.Init();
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

    //判断为整數
    var teNum= /^-?[0-9]\d*$/;
    if (!teNum.test($("#setNumScore").val())){
        clickautohide(1);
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
                        var queryIn3 = TableInit3(data.controlInfo);
                        queryIn3.Init();

                        var queryIn4 = TableInit4(data.controlFinish);
                        queryIn4.Init();
                    }
                });
            }
        },
        error:function () {
            clickautohide(6);
        }
    });
});

//點控記錄修改弹出框
function proFormatter(value,row,index) {
    return[
        '<a id="managerPro"  data-am-modal="{target: \'#myModalalPro\', closeViaDimmer: 0}" type="button" >'+changeNumDateFormat(value)+'</a>'
    ].join("")
}

function scoreFormatter(value,row,index) {
    return[
        '<a id="managerScore"  data-am-modal="{target: \'#myModalalScore\', closeViaDimmer: 0}" type="button" >'+changeNumDateFormat(value)+'</a>'
    ].join("")
}


//點控記錄,进行中點控
var TableInit3 = function (data) {
    var oTableInit3 = new Object();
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
                title: '开始時間',
                align: 'center',
                sortable : true,
                // formatter: function (value, row, index) {
                //     return changeDateFormat(value)
                // }
            }, {
                field: 'cProbability',
                title: '作弊率',
                align: 'center',
                sortable : true,
                formatter:proFormatter
            }, {
                field: 'ScoreFirst',
                title: '作弊初始值',
                align: 'center',
                sortable : true,
                formatter: scoreFormatter
            }, {
                field: 'cScore',
                title: '剩餘作弊值',
                align: 'center',
                sortable : true,
                formatter: scoreFormatter
            }, {
                field: 'Description',
                title: '點控備註',
                align: 'center',
                sortable : true,
                // formatter: function (value, row, index) {
                //     return changeNumDateFormat(value)
                // },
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
var TableInit4 = function (data) {
    var oTableInit4 = new Object();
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
            // strictSearch: true,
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
                title: '开始時間',
                align: 'center',
                sortable : true,
                // formatter: function (value, row, index) {
                //     return changeDateFormat2(value)
                // }
            }, {
                field: 'FinishTime',
                title: '完成時間',
                align: 'center',
                sortable : true,
            }, {
                field: 'StartScore',
                title: '作弊值',
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
            }, {
                field: 'BlackOrWhite',
                title: '作弊率',
                align: 'center',
                sortable : true,

            }, {
                field: 'UserType',
                title: '玩家類型',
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
    $.ajax({
        type: "post",
        url: ctx+ "/usergold/userScoreInfo/queryControlInfo",
        dataType: "json",
        data:{UserId:$("#useridNShow").val()},
        success: function(data){
            var queryIn3 = TableInit3(data.controlInfo);
            queryIn3.Init();

            var queryIn4 = TableInit4(data.controlFinish);
            queryIn4.Init();
        }
    });
});

//關聯賬戶
var TableInit5 = function (data) {
    var oTableInit5 = new Object();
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
            uniqueId: "UserId",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [{
                field: 'UserID',
                title: '玩家Id',
                align: 'center',
                sortable : true
            }, {
                field: 'RegisterMachine',
                title: '玩家機器碼',
                align: 'center',
                sortable : true
            }, {
                field: 'LastLogonIP',
                title: '登錄IP',
                align: 'center',
                sortable : true
            },{
                field: 'RegisterIP',
                title: '註冊IP',
                align: 'center',
                sortable : true
            }, {
                field: 'WinGameScore',
                title: '玩家總輸贏',
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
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
});

