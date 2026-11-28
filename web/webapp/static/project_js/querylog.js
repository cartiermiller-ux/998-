getDate();
var languageNow = 0;
var languageDate = 'zh-CN';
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
        if (languageNow == 0){
            languageDate = 'zh-CN';
        }else if(languageNow == 1){
            languageDate = 'en';
        }
        //1.初始化Table
        var oTable = new TableInit(data.language);
        oTable.Init();
        DatetimeBegin(languageDate);
        DatetimeEnd(languageDate);
        DatetimeSearch(languageDate);
    }
});
//查詢
$("#query").unbind().click(function () {
    var queryInfo = TableInit(languageNow);
    queryInfo.Init();
});


//重置查詢框
$("#reset").unbind().click(function () {
    $("#userid").val("");
    $("#NickName").val("");
    $("#addDateBegin").val("");
    $("#addDateEnd").val("");
    $("#isCustomer").val("0");
    $("#username").val("")
});

function toPage() {
    var pageNum = $("#pageNum").val();
    if (pageNum) {
        $('#maintable').bootstrapTable('selectPage', parseInt(pageNum));
    }
};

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
        language:languageDate,//显示中文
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


//状态判断
window.operateEvents = {
    "click #managerN":function(e,value,row,index) {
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


        if (row.probability == 0) {
            $("#cProbability").val(row.cProbability);
        } else {
            $("#cProbability").val(row.cProbability);
        }

        $("#cScore").val(row.cScore);
        if (languageNow == 0){
                var AccountStatus = "";
            if (row.UserStatus != 10 && row.IsVisitor == 0) {
                AccountStatus = "正式用戶";
            } else if (row.UserStatus == 10) {
                AccountStatus = "至尊用戶";
            }
            $("#AccountStatusNNeed").val(row.Nullity);

            if (row.Nullity == 0) {
                AccountStatus += "/正常";
                $("#AccountStatusN").removeClass("text-red");
                $("#KillModify").html("封禁");
                $("#KillModify").removeClass("am-btn-success").addClass("am-btn-danger");
            } else {
                AccountStatus += "/封禁";
                $("#AccountStatusN").addClass("text-red");
                $("#KillModify").html("解封");
                $("#KillModify").removeClass("am-btn-danger").addClass("am-btn-success");
            }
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
        }
        $("#AccountStatusN").val(AccountStatus);
        FinishControl(row.UserId);


        $.ajax({
            type: "post",
            url: ctx+ "/blackwhitelog/userLog/queryAssociation",
            dataType: "json",
            data:{userId:$("#useridNShow").val()},
            success: function(data){
                $("#NetGameScoreShow2").val(data.totalWinScore);
                $("#TodayNetGameScore").val(data.userTodayNetScore);
                $("#nowStatus").val(data.onlineStatus);
                userLogin(data.AssociationInfo)
            }
        });
    }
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



//封号
$("#closedAccount").unbind().click(function () {
    $.ajax({
        type: "post",
        url: ctx+ "/blackwhitelog/userLog/kickUser",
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
        url: ctx+ "/blackwhitelog/userLog/openUser",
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
        url: ctx+ "/blackwhitelog/userLog/setProbability",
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


function getDate(){
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/blackwhitelog/userLog/queryCountControl",
        success: function (result) {
            $("#overWinScore").val(changeNumDateFormat((result.SumScore!=null||result.SumScore!="")?result.SumScore:0));
            $("#overLoseScore").val(changeNumDateFormat((result.SurplusScore!=null||result.SurplusScore!="")?result.SurplusScore:0));
            $("#finishWinScore").val(changeNumDateFormat((result.finishSumScore!=null||result.finishSumScore!="")?result.finishSumScore:0));
            $("#finishLoseScore").val(changeNumDateFormat((result.finishSurpScore!=null||result.TotalBuy!="")?result.finishSurpScore:0));
            $("#cancelWinScore").val(changeNumDateFormat((result.cancelSumScore!=null||result.cancelSumScore!="")?result.cancelSumScore:0));
            $("#cancelLoseScore").val(changeNumDateFormat((result.cancelSurpScore!=null||result.cancelSurpScore!="")?result.cancelSurpScore:0));
        }
    });
}


var TableInit = function (language) {
    //0繁体中文,1英语
    var title=[];
    if (language == 0){
        $("#initializePass").html("初始化用戶登錄密碼");
        $("#newNickName").attr("placeholder","輸入暱稱");
        $("#modifyNickName").html("修改暱稱");
        $("#setDescription").html("點控理由");
        $("#setProbabilityNum").attr("placeholder","輸入作弊率(整數)");
        $("#setScoreNum").attr("placeholder","輸入作弊分(正值)");
        $("#setProbability").html("設置");

        $("#setDescriptionN").html("點控理由");
        $("#setProbabilityNumN").attr("placeholder","輸入作弊率(整數)");
        $("#setScoreNumN").attr("placeholder","輸入作弊分(正值)");
        $("#setProbabilityN").html("設置");

        $("#closedAccount").html("封号");
        $("#query").html("查詢");
        $("#reset").html("重置");
        $("#managerall").html("批量管理");
        $("#CoinModify").html("金幣變動記錄");
        $("#ProModify").html("修改作弊率");
        $("#ConModify").html("點控記錄");
        $("#KillModify").html("封禁/解封");
        $("#BlackCard").html("黑卡/解卡");
        $("#TransModify").html("轉賬記錄");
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
        title= ['序號','玩家ID','玩家暱稱','作弊率','作弊初始值','剩餘作弊值','新手作弊率','新手作弊初始值','新手剩餘作弊值','任務狀態','加入時間','备注','操作']
    }else if(language == 1){
        $("#initializePass").html("Initialize User Login Password");
        $("#newNickName").attr("placeholder","Enter Nickname");
        $("#modifyNickName").html("Modify Nick Name");
        $("#setDescription").html("Cheat Reason");
        $("#setProbabilityNum").attr("placeholder","Enter Cheat Rate(Integer)");
        $("#setScoreNum").attr("placeholder","Enter Cheat Score(Positive Number)");
        $("#setProbability").html("Setting");

        $("#setDescriptionN").html("Cheat Reason");
        $("#setProbabilityNumN").attr("placeholder","Enter Cheat Rate(Integer)");
        $("#setScoreNumN").attr("placeholder","Enter Cheat Score(Positive Number)");
        $("#setProbabilityN").html("Setting");

        $("#closedAccount").html("Block Account");
        $("#query").html("Inquire");
        $("#reset").html("Reset");
        $("#managerall").html("Batch Management");
        $("#CoinModify").html("Score Change Record");
        $("#ProModify").html("Modify Cheating Rate");
        $("#ConModify").html("Cheating Record");
        $("#KillModify").html("Banned/unblocked");
        $("#BlackCard").html("Test Account/Formal Account");
        $("#TransModify").html("Transfer Record");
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
        title= ['Number','User ID','Nick Name','Cheating Rate','Initial Cheating Score','Remaining Cheating Score','Novice Cheating Rate','Novice Initial Cheating Score','Novice Remaining Cheating Score','Task Status',
            'Enter  Date','Remark','Operating']
    }
    var oTableInit = new Object(title);
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/blackwhitelog/userLog/getLogInfo',         //請求后台的URL（*）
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
            pageSize: 10,                       //每页的记录行數（*）
            pageList: [10, 25, 50, 100, 1000],        //可供選擇的每页的行數（*）
            search: true,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            strictSearch: true,
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            height: 720,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "userid",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            rowStyle: function (row, index) {
                var style = "";
                if(row.Nullity==1){
                    style='warning';
                }
                return { classes: style }
            },
            columns: [{
                field: 'SerialNumber',
                title: title[0],
                align: 'center',
                formatter: function (value, row, index) {
                    return index+1;
                }
            }, {
                field: 'UserId',
                title: title[1],
                align: 'center'
            }, {
                field: 'NickName',
                title:  title[2],
                align: 'center',
                // events:operateEvents,
                // formatter:aFormatter
            }, {
                field: 'cProbability',
                title:  title[3],
                align: 'center',
                sortable : true,
            }, {
                field: 'ScoreFirst',
                title:  title[4],
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
            }, {
                field: 'cScore',
                title:  title[5],
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
            },{
                field: 'NewPro',
                title:  title[6],
                align: 'center',
                sortable : true,
            },{
                field: 'NewScoreFirst',
                title:  title[7],
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
            },{
                field: 'NewScore',
                title:  title[8],
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
            },{
                field: 'status',
                title:  title[9],
                align: 'center',
                // sortable : true,
                cellStyle :function (value, row, index) {
                    if(value == "进行中"){
                        return {
                            css:{"color":"#bd0000"}
                        }
                    }else if(value == "已完成"){
                        return {
                            css:{"color":"#28a200"}
                        }
                    }else{
                        return {
                            css:{"color":"#7500b3"}
                        }
                    }
                },

            }, {
                field: 'EnterTime',
                title:  title[10],
                sortable : true,
                align: 'center',
                // formatter: function (value, row, index) {
                //     return changeDateFormat(value)
                // }
            },
            {
                field: 'Description',
                title:  title[11],
                align: 'center'
            }
            ]
        });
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
            addDateBegin:$("#addDateBegin").val(),
            addDateEnd:$("#addDateEnd").val(),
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
        url: ctx+ "/blackwhitelog/userLog/queryFinishControl",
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
    $("[name='userName']").html("玩家Id: "+ $("#useridShow").val()+ ", 玩家暱稱: " + $("#NickNameShow").val());

    $.ajax({
        type: "post",
        url: ctx+ "/UserAnalysis/OnlineUserNumber/queryUserHouseWinLose",
        dataType: "json",
        data:{userId:$("#useridShow").val(),date:$("#begindate").val()},
        success: function(data){
            console.log(data);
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
            url:ctx+ '/blackwhitelog/userLog/queryScoreChangeInfo',         //請求后台的URL（*）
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
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
            }, {
                field: 'endScore',
                title: title[4],
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
            }, {
                field: 'changeScore',
                title: title[5],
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
    var queryInfo1 = TableInit1();
    queryInfo1.Init();
    $btn.button('reset');

    $.ajax({
        type: "post",
        url: ctx+ "/UserAnalysis/OnlineUserNumber/queryUserHouseWinLose",
        dataType: "json",
        data:{userId:$("#useridShow").val(),date:$("#begindate").val()},
        success: function(data){
            console.log(data);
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
            url: ctx+ "/blackwhitelog/userLog/kickUser",
            data: {userid:$("#useridNShow").val()},
            dataType: "json",
            success: function(data){
                if(data.state == "success") {
                    clickautohide(5);
                    var queryIn = TableInit();
                    queryIn.Init();
                    var AccountStatusNow = "";
                    if (languageNow == 0){
                        if($("#UserStatusNeed").val() != 10 &&  $("#IsVisitorNeed").val() == 0){
                            AccountStatusNow = "正式用戶";
                        }else if($("#UserStatusNeed").val() == 10){
                            AccountStatusNow = "至尊用戶";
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
                        $("#AccountStatusN").val(AccountStatusNow + "/Normal");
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
            url: ctx+ "/blackwhitelog/userLog/openUser",
            data: {userid:$("#useridNShow").val()},
            dataType: "json",
            success: function(data){
                clickautohide(8);
                var queryIn = TableInit();
                queryIn.Init();
                var AccountStatusNow = "";
                if (languageNow == 0){
                    if($("#UserStatusNeed").val() != 10 &&  $("#IsVisitorNeed").val() == 0){
                        AccountStatusNow = "正式用戶";
                    }else if($("#UserStatusNeed").val() == 10){
                        AccountStatusNow = "至尊用戶";
                    }
                    $("#AccountStatusN").removeClass("text-red");
                    $("#AccountStatusN").val(AccountStatusNow + "/正常");
                    $("#KillModify").html("封禁");

                }else if(languageNow == 1){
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
            url:ctx+ '/blackwhitelog/userLog/getTransferCoin',         //請求后台的URL（*）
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
            // strictSearch: true,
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
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            },{
                field: 'transferCoin',
                title: title[4],
                sortable : true,
                align: "center",
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
                cellStyle :function (value, row, index) {
                    return {
                        css:{"color":"#7500b3","font-size":"18px"}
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
                    css:{"color":"#8756d6"}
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
    var queryIn2 = TableInit2(languageNow);
    queryIn2.Init();
});

//設置作弊率
$("#ProModify").unbind().click(function () {
    $('#myModa4').modal('toggle');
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
        url: ctx+ "/blackwhitelog/userLog/setProbability",
        data: {cProbability:$("#setProbabilityNumN").val(),UserId:$("#useridNShow").val(),ctrScore:$("#setScoreNumN").val(),description:$("#setDescriptionN").val(),totalCoinShowNeed:$("#totalCoinNShow").val(),NetGameScoreShowNeed:$("#NetGameScoreNShow").val(),NewUser:"1"},
        dataType: "json",
        success: function(data){
            if(data.state == "success"){
                clickautohide(10);
                $("#cProbability").val($("#setProbabilityNumN").val());
                $("#cScore").val($("#setScoreNumN").val());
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
                        controlInfo(data);
                    }
                });
            }
        },
        error:function () {
            clickautohide(6);
        }
    });
});
function controlInfo(data) {
    var queryIn3 = TableInit3(data.controlInfo,languageNow);
    queryIn3.Init();

    var queryIn4 = TableInit4(data.controlFinish,languageNow);
    queryIn4.Init();
}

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
                        controlInfo(data);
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
                formatter:proFormatter
            }, {
                field: 'ScoreFirst',
                title: title[2],
                align: 'center',
                sortable : true,
                formatter: scoreFormatter
            }, {
                field: 'cScore',
                title: title[3],
                align: 'center',
                sortable : true,
                formatter: scoreFormatter
            }, {
                field: 'Description',
                title: title[4],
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
                title: title[1],
                align: 'center',
                sortable : true,
            }, {
                field: 'StartScore',
                title: title[2],
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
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
    $.ajax({
        type: "post",
        url: ctx+ "/blackwhitelog/userLog/queryControlInfo",
        dataType: "json",
        data:{UserId:$("#useridNShow").val()},
        success: function(data){
            controlInfo(data);
        }
    });
});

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
                title: title[2],
                align: 'center',
                sortable : true
            },{
                field: 'RegisterIP',
                title: title[3],
                align: 'center',
                sortable : true
            }, {
                field: 'WinGameScore',
                title: title[4],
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


