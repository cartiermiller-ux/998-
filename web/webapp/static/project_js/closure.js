/*红色条为封号玩家,绿色为至尊玩家*/
var languageNow = 0;
var languageDate = 'zh-CN';
var exRate = 0;
var decimal = 0;
var prompt = []
$(".EN").each(function () {
    $(this).removeClass("language-dis").addClass("language-dis")
})

$(".CN").each(function () {
    $(this).removeClass("language-dis").addClass("language-dis")
})
$.ajax({
    type: "post",
    url: ctx+ "/userAnalysis/closure/language",
    dataType: "json",
    success: function(data){
        languageNow = data.language;
        exRate = data.exRate;
        decimal = data.decimal;

        if (languageNow == 0){
            languageDate = 'zh-CN';
            prompt = ['封殺玩家賬號成功!','封殺玩家賬號失敗!','解凍玩家賬號成功!']
        }else if(languageNow == 1){
            languageDate = 'en';
            prompt = ['Blocked player account success!','Blocked player account failure!','Unlock player account successfully!']
        }
        //1.初始化Table
        var oTable = new TableInit(data.language);
        oTable.Init();
        DatetimeBegin(languageDate);
        DatetimeEnd(languageDate);
        DatetimeSearch(languageDate);
    }
});

function aFormatter(value, row, index) {
    return[
        '<a id="manager"  data-am-modal="{target: \'#myModal\', closeViaDimmer: 0}"  >'+value+'</a>'
    ].join("")
}

//查詢
$("#query").unbind().click(function () {
    var queryInfo = TableInit(languageNow);
    queryInfo.Init();
});

//重置查詢框
$("#reset").unbind().click(function () {
    $("#userid").val("");
    $("#NickName").val("");
    $("#registerDateBegin").val("");
    $("#registerDateEnd").val("");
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

function FinishControl(userId){
    $.ajax({
        type: "post",
        url: ctx+ "/userAnalysis/closure/queryFinishControl",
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

//状态判断
window.operateEvents = {
    "click #manager":function(e,value,row,index){
        $("#finishTime").val("");
        $("#useridShow").val("");
        $("#NickNameShow").val("");
        $("#AccountsShow").val("");
        $("#totalCoinShow").val("");
        $("#NetGameScoreShow").val("");
        $("#BuyScoreShow").val("");
        $("#SellScoreShow").val("");
        $("#InsureScoreShow").val("");
        $("#RegisterDateShow").val("");
        $("#LastLogonDateShow").val("");
        $("#cProbability").val("");
        $("#cScore").val("");
        $("#userScore").val("");
        $("#AccountStatus").val("");
        $("#UserStatusNeed").val("");
        $("#IsVisitorNeed").val("");
        $("#NetGameScoreShow2").val("");
        $("#nowStatus").val("");
        $("#NewPro").val("");
        $("#NewScore").val("");

        $("#useridShow").val(row.UserId);
        $("#NickNameShow").val(row.NickName);
        $("#AccountsShow").val(row.Accounts);
        $("#totalCoinShow").val((row.totalCoin/exRate).toFixed(decimal));
        $("#NetGameScoreShow").val((row.NetGameScore/exRate).toFixed(decimal));
        $("#BuyScoreShow").val((row.BuyScore/exRate).toFixed(decimal));
        $("#SellScoreShow").val((row.SellScore/exRate).toFixed(decimal));
        $("#userScore").val((row.Score/exRate).toFixed(decimal));
        $("#InsureScoreShow").val((row.InsureScore/exRate).toFixed(decimal));
        $("#RegisterDateShow").val(changeDateFormat(row.RegisterDate));
        $("#LastLogonDateShow").val(changeDateFormat(row.LastLogonDate));
        $("#UserStatusNeed").val(row.UserStatus);
        $("#IsVisitorNeed").val(row.IsVisitor);
        $("#NewPro").val(row.NewPro);
        $("#NewScore").val((row.NewScore/exRate).toFixed(decimal));


        if(row.cProbability==0){
            $("#cProbability").val(row.cProbability);
        }else {
            $("#cProbability").val(row.cProbability);
        }

        $("#cScore").val((row.cScore/exRate).toFixed(decimal));
        var AccountStatus = "";
        if(languageNow == 0){
            if(row.UserStatus!=10 && row.IsVisitor==0){
                AccountStatus = "正式用戶";
            }else if(row.UserStatus == 10){
                AccountStatus = "代理";
            }

            $("#AccountStatusNeed").val(row.Nullity);
            if(row.Nullity==0){
                AccountStatus += "/正常";
                $("#AccountStatus").removeClass("text-red");
                $("#KillModify").html("封禁");
                $("#KillModify").removeClass("am-btn-success").addClass("am-btn-danger");
            }else {
                AccountStatus += "/封禁";
                $("#AccountStatus").addClass("text-red");
                $("#KillModify").html("解封");
                $("#KillModify").removeClass("am-btn-danger").addClass("am-btn-success");
            }
        }else if(languageNow == 1){
            if(row.UserStatus!=10 && row.IsVisitor==0){
                AccountStatus = "Normal User";
            }else if(row.UserStatus == 10){
                AccountStatus = "Agent";
            }

            $("#AccountStatusNeed").val(row.Nullity);
            if(row.Nullity==0){
                AccountStatus += "/Normal";
                $("#AccountStatus").removeClass("text-red");
                $("#KillModify").html("Banned");
                $("#KillModify").removeClass("am-btn-success").addClass("am-btn-danger");
            }else {
                AccountStatus += "/Banned";
                $("#AccountStatus").addClass("text-red");
                $("#KillModify").html("Unblock");
                $("#KillModify").removeClass("am-btn-danger").addClass("am-btn-success");
            }
        }

        $("#AccountStatus").val(AccountStatus);
        FinishControl(row.UserId);

        $.ajax({
            type: "post",
            url: ctx+ "/userAnalysis/closure/queryAssociation",
            dataType: "json",
            data:{userId:$("#useridShow").val()},
            success: function(data){
                $("#NetGameScoreShow2").val((data.totalWinScore/exRate).toFixed(decimal));
                $("#TodayNetGameScore").val((data.userTodayNetScore/exRate).toFixed(decimal));
                $("#nowStatus").val(data.onlineStatus);
                var queryIn5 = TableInit5(data.AssociationInfo,languageNow);
                queryIn5.Init();
            }
        });
    }
}


//提示消息
function clickautohide(i){
    var tip = "";
    switch(i){
        case 5:
            tip = prompt[0];
            break;
        case 7:
            tip = prompt[1];
            break;
        case 8:
            tip = prompt[2];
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
        $("#cellScroeBegin").html("下限");
        $("#cellScroeEnd").html("上限");
        $("#registerDateEnd").html("日期查詢");
        $("#query").html("查詢");
        $("#reset").html("重置");
        $("#setDescriptionPro").html("點控理由");
        $("#setNumPro").html("輸入修改數值(-1000-1000)");
        $("#setPro").html("修改");
        $("#setDescriptionScore").html("點控理由");
        $("#setNumScore").html("輸入修改數值(整數)");
        $("#setScore").html("修改");
        $("#AssociationQuery").html("關聯用戶");
        $("#CoinModify").html("金幣變動記錄");
        $("#begindate").html("搜索日期");
        $("#QueryTransInfo").html("查詢");
        $("#setDescription").html("點控理由");
        $("#setProbabilityNum").attr("placeholder","輸入作弊率(-1000-1000)");
        $("#setScoreNum").attr("placeholder","輸入作弊分(正值)");
        $("#setProbability").html("設置");

        $(".EN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis")
        })
        title= ['玩家ID','玩家暱稱','總金幣','總輸贏','作弊率','剩餘作弊值','新手作弊率','新手剩餘作弊值',
            '註冊時間','用戶狀態','備註']
    }else if(language == 1){
        $("#cellScroeBegin").html("Lower Limit");
        $("#cellScroeEnd").html("Upper Limit");
        $("#registerDateEnd").html("Query By Date");
        $("#query").html("Inquire");
        $("#reset").html("Reset");
        $("#setDescriptionPro").html("Cheating Reson");
        $("#setNumPro").html("Enter Cheat Rate(-1000-1000)");
        $("#setPro").html("Modify");
        $("#setDescriptionScore").html("Cheat Reason");
        $("#setNumScore").html("Enter Cheat Score(Positive Number)");
        $("#setScore").html("Modify");
        $("#AssociationQuery").html("Associated User");
        $("#CoinModify").html("Score Change Record");
        $("#begindate").html("Search Date");
        $("#QueryTransInfo").html("Inquire");
        $("#setDescription").html("Cheat Reason");
        $("#setProbabilityNum").attr("placeholder","Enter Cheat Rate(-1000-1000)");
        $("#setScoreNum").attr("placeholder","Enter Cheat Score(Positive Number)");
        $("#setProbability").html("Setting");

        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })
        title= ['User ID','Nick Name', 'Total Coin','Win/Lose Today','Cheating Rate',
            'Remaining Cheating Score','Novice Cheating Rate','Novice Remaining Cheating Score','Registration Time','User Status','Remark']
    }
    var oTableInit = new Object(title);
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/userAnalysis/closure/queryClosure',         //請求后台的URL（*）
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
            search: true,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            // strictSearch: true,
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            height: 780,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "userid",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [{
                field: 'UserId',
                title: title[0],
                align: 'center'
            }, {
                field: 'NickName',
                title: title[1],
                align: 'center',
                events:operateEvents,
                formatter:aFormatter
            }, {
                field: 'totalCoin',
                title: title[2],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            }, {
                field: 'NetGameScore',
                title: title[3],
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
                            css:{"color":"rgb(251, 0, 255)"}
                        }
                    }
                },
            }, {
                field: 'cProbability',
                title: title[4],
                align: 'center',
            }, {
                field: 'cScore',
                title: title[5],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
            }, {
                field: 'NewPro',
                title: title[6],
                align: 'center',
            },{
                field: 'NewScore',
                title: title[7],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
            },{
                field: 'RegisterDate',
                title: title[8],
                sortable : true,
                align: 'center',
                formatter: function (value, row, index) {
                    return changeDateFormat(value)
                }
            }, {
                field: 'UserStatus',
                title: title[9],
                sortable : true,
                align: 'center',
                formatter: function (value, row, index) {
                    return changeDateFormat(value)
                }
            }, {
                field: 'Description',
                title: title[10],
                align: 'center'
            }]
        });
        $('#maintable').bootstrapTable('hideColumn', 'UserStatus');
        $('#maintable').bootstrapTable('hideColumn', 'Nullity');
    };

    //得到查詢的参數
    oTableInit.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            PageSize: params.limit,   //页面大小
            PageIndex: params.offset,  //页码
            sortOrder: params.order,//排序
            sortName:params.sort,//排序字段
            userid:$("#userid").val(),
            NickName:$("#NickName").val()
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
        $("[name='userName']").html("玩家Id: "+ $("#useridShow").val()+ ", 玩家暱稱: " + $("#NickNameShow").val());
    }else if(languageNow == 1){
        $("[name='userName']").html("UserId: "+ $("#useridShow").val()+ ", Nick Name: " + $("#NickNameShow").val());
    }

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
            url:ctx+ '/userAnalysis/closure/queryScoreChangeInfo',         //請求后台的URL（*）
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
            userId:$("#useridShow").val(),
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
    if($("#AccountStatusNeed").val() == 0){
        $.ajax({
            type: "post",
            url: ctx+ "/userAnalysis/closure/kickUser",
            data: {userid:$("#useridShow").val()},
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
                    $("#AccountStatusNeed").val("1");
                }
            },
            error:function () {
                clickautohide(6);
            }
        });
    }else if($("#AccountStatusNeed").val() == 1){
        $.ajax({
            type: "post",
            url: ctx+ "/userAnalysis/closure/openUser",
            data: {userid:$("#useridShow").val()},
            dataType: "json",
            success: function(data){
                clickautohide(8);
                var queryIn = TableInit();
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
                };
                $("#KillModify").removeClass("am-btn-success").addClass("am-btn-danger");
                $("#AccountStatusNeed").val("0")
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
            url:ctx+ '/userAnalysis/closure/getTransferCoin',         //請求后台的URL（*）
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
                    if(value == $("#useridShow").val()){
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
                    if(value == $("#useridShow").val()){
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
                        css:{"color":"#dd4c4c","font-size":"18px"}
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
                title:title[7],
                align: "center"
            }]
        });
    };

    //得到查詢的参數
    oTableInit2.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            PageSize: params.limit,   //页面大小
            PageIndex: params.offset,  //页码
            userId:$("#useridShow").val(),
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
    if (languageNow == 0){
        $("[name='userName']").html("玩家Id: "+ $("#useridShow").val()+ ", 玩家暱稱: " + $("#NickNameShow").val());
    }else if(languageNow == 1){
        $("[name='userName']").html("UserId: "+ $("#useridShow").val()+ ", Nick Name: " + $("#NickNameShow").val());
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
    if (languageNow == 0){
        $("[name='userName']").html("玩家Id: "+ $("#useridShow").val()+ ", 玩家暱稱: " + $("#NickNameShow").val());
    }else if(languageNow == 1){
        $("[name='userName']").html("UserId: "+ $("#useridShow").val()+ ", Nick Name: " + $("#NickNameShow").val());
    }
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
    if (!tePro.test($("#setProbabilityNum").val()) && $("#setProbabilityNum").val() >= -1000 && $("#setProbabilityNum").val() <= 1000){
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
        url: ctx+ "/userAnalysis/closure/setProbability",
        data: {cProbability:$("#setProbabilityNum").val(),UserId:$("#useridShow").val(),ctrScore:$("#setScoreNum").val(),description:$("#setDescription").val(),totalCoinShowNeed:$("#totalCoinShow").val(),NetGameScoreShowNeed:$("#NetGameScoreShow").val(),NewUser:$("#typeUser").val()},
        dataType: "json",
        success: function(data){
            if(data.state == "success"){
                clickautohide(10);
                $("#cProbability").val($("#setProbabilityNum").val());
                $('#myModa4').modal('close');
                $("#setProbabilityNum").val("");
                $("#setScoreNum").val("");
                $("#setDescription").val("");
                if($("#typeUser").val() == 1){
                    $("#cScore").val(data.CtrScore);
                }else if($("#typeUser").val() == 0){
                    $("#NewPro").val(data.NewScore)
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
        data: {cProbability:$("#setNumPro").val(),UserId:$("#useridShow").val(),NewUser:$("#typeUser").val(),description:$("#setDescriptionPro").val()},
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
                    data:{UserId:$("#useridShow").val()},
                    success: function(data){
                        var queryIn3 = TableInit3(data.controlInfo,languageNow);
                        queryIn3.Init();

                        var queryIn4 = TableInit4(data.controlFinish,languageNow);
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
        data: {cProbability:"",ctrScore:$("#setNumScore").val(),UserId:$("#useridShow").val(),NewUser:$("#typeUser").val(),description:$("#setDescriptionScore").val()},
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
                    data:{UserId:$("#useridShow").val()},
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
            UserId:$("#useridShow").val()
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
            UserId:$("#useridShow").val()
        };
        return temp;
    };
    return oTableInit4;
};

//點控數据查詢
$("#ConModify").unbind().click(function () {
    $('#myModa5').modal('toggle');
    $("[name='userName']").html("");
    $("[name='userName']").html("玩家Id: "+ $("#useridShow").val()+ ", 玩家暱稱: " + $("#NickNameShow").val());
    $.ajax({
        type: "post",
        url: ctx+ "/userAnalysis/closure/queryControlInfo",
        dataType: "json",
        data:{UserId:$("#useridShow").val()},
        success: function(data){
            var queryIn3 = TableInit3(data.controlInfo,languageNow);
            queryIn3.Init();

            var queryIn4 = TableInit4(data.controlFinish,languageNow);
            queryIn4.Init();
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
            userId:$("#useridShow").val()
        };
        return temp;
    };
    return oTableInit5;
};

$("#AssociationQuery").unbind().click(function () {
    $('#myModa6').modal('toggle');
    $("[name='userName']").html("");
    if (languageNow == 0){
        $("[name='userName']").html("玩家Id: "+ $("#useridShow").val()+ ", 玩家暱稱: " + $("#NickNameShow").val());
    }else if(languageNow == 1){
        $("[name='userName']").html("UserId: "+ $("#useridShow").val()+ ", Nick Name: " + $("#NickNameShow").val());
    }
});

