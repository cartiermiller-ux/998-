$(function () {
    //1.初始化Table
    var oTable = new TableInit();
    oTable.Init();
});

function toPage() {
    var pageNum = $("#pageNum").val();
    if (pageNum) {
        $('#maintable').bootstrapTable('selectPage', parseInt(pageNum));
    }
}

//查詢
$("#query").unbind().click(function () {
    var queryInfo = TableInit();
    queryInfo.Init();
});

//重置查詢框
$("#reset").unbind().click(function () {
    $("#upUsers").val("");
    $("#downUsers").val("");
});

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

var TableInit = function () {
    var oTableInit = new Object();
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/membermanage/MemberManage/queryUpOrDown',         //請求后台的URL（*）
            method: 'get',                      //請求方式（*）
            toolbar: '#toolbar',                //工具按钮用哪个容器
            striped: true,                      //是否显示行间隔色
            cache: false,                       //是否使用缓存，默认为true，所以一般情况下需要設置一下这个属性（*）
            pagination: true,                   //是否显示分页（*）
            sortable: true,                     //是否启用排序
            sortName:"LastLogonDate",             //排序列名
            sortOrder: "desc",                   //排序方式
            queryParams: oTableInit.queryParams,//传递参數（*）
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
            columns: [ {
                field: 'number',
                title: '序號',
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
                title: '玩家ID',
                align: 'center',
                sortable : true
            }, {
                field: 'NickName',
                title: '用戶暱稱',
                align: 'center',
                sortable : true,
                events:operateEvents,
                formatter:AddFunctionAlty
            }, {
                field: 'Score',
                title: '金幣',
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            }, {
                field: 'TodayWinLose',
                title: '今日輸贏',
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            },{
                field: 'NetGameScore',
                title: '總輸贏',
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            }, {
                field: 'BuyScore',
                title: '總上分',
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
                cellStyle:function (value, row, index) {
                    if(value ==0){
                        return {
                            css:{"color":"#bd0000"}
                        }
                    }else if(value > 0){
                        return {
                            css:{"color":"#7500b3"}
                        }
                    }
                }
            },{
                field: 'SellScore',
                title: '總下分',
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
                cellStyle:{
                    css:{"color":"#28a200"}
                }
            },{
                field: 'cProbability',
                title: '当前作弊率',
                align: 'center',
                sortable : true
            }, {
                field: 'cScore',
                title: '剩餘作弊分數',
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                }
            }, {
                field: 'NewPro',
                title: '新手作弊率',
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return DateFormatNow(value)
                },
            },{
                field: 'NewScore',
                title: '新手剩餘作弊值',
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeNumDateFormat(value)
                },
            },{
                field: 'LastLogonDate',
                title: '最後登錄時間',
                sortable : true,
                align: 'center',
                formatter: function (value, row, index) {
                    return changeDateFormat(value)
                }
            },{
                field: 'RegisterDate',
                title: '註冊日期',
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeDateFormat(value)
                }
            }
            ]
        });
    };

    //得到查詢的参數
    oTableInit.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            PageSize: params.limit,   //页面大小
            PageIndex: params.offset,  //页码
            UpUserId:$("#upUsers").val(),
            DownUserId:$("#downUsers").val()
        };
        return temp;
    };
    return oTableInit;
};

function changeNumDateFormat(value) {
    if(value == null || value ==""){
        value= 0;
    }
    var text = value + "";
    var re=/(?=(?!\b)(\d{3})+$)/g; //分割數字 1,000
    text = text.replace(re,",");
    return text;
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

//管理按钮
function AddFunctionAlty(value,row,index) {
    return[
        '<a id="manager" data-am-modal="{target: \'#myModal\', closeViaDimmer: 0}" type="button" >'+row.NickName+'</button>'
    ].join("")
}

function FinishControl(userId){
    $.ajax({
        type: "post",
        url: ctx+ "/UserAnalysis/OnlineUserNumber/queryFinishControl",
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
        $("#totalCoinShow").val(row.totalCoin);
        $("#NetGameScoreShow").val(row.NetGameScore);
        $("#BuyScoreShow").val(row.BuyScore);
        $("#SellScoreShow").val(row.SellScore);
        $("#userScore").val(row.Score);
        $("#InsureScoreShow").val(row.InsureScore);
        $("#RegisterDateShow").val(changeDateFormat(row.RegisterDate));
        $("#LastLogonDateShow").val(changeDateFormat(row.LastLogonDate));
        $("#UserStatusNeed").val(row.UserStatus);
        $("#IsVisitorNeed").val(row.IsVisitor);
        $("#NewPro").val(row.NewPro);
        $("#NewScore").val(row.NewScore);


        if(row.cProbability==0){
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
        $("#AccountStatus").val(AccountStatus);
        FinishControl(row.UserId);

        $.ajax({
            type: "post",
            url: ctx+ "/UserAnalysis/OnlineUserNumber/queryAssociation",
            dataType: "json",
            data:{userId:$("#useridShow").val()},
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
        case 10:
            tip = "設置成功!";
            break;
        case 11:
            tip = "清除成功!";
            break;
        // case 18:
        //     tip = "請輸入需要修改的暱稱名!";
        //     break;
    }
    ZENG.msgbox.show(tip, i, 3000);
}

function DateFormatNow(value) {
    if(value==0){
        return value;
    }
    return value +"%";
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
            url:ctx+ '/UserAnalysis/OnlineUserNumber/queryScoreChangeInfo',         //請求后台的URL（*）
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
                title: '變化后',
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
    if($("#AccountStatusNeed").val() == 0){
        $.ajax({
            type: "post",
            url: ctx+ "/UserAnalysis/OnlineUserNumber/kickUser",
            data: {userid:$("#useridShow").val()},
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
                    $("#AccountStatus").addClass("text-red");
                    $("#AccountStatus").val(AccountStatusNow + "/封禁");
                    $("#KillModify").html("解封");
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
            url: ctx+ "/UserAnalysis/OnlineUserNumber/openUser",
            data: {userid:$("#useridShow").val()},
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
                $("#AccountStatus").removeClass("text-red");
                $("#AccountStatus").val(AccountStatusNow + "/正常");
                $("#KillModify").html("封禁");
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
var TableInit2 = function () {
    var oTableInit2 = new Object();
    //初始化Table
    oTableInit2.Init = function () {
        $('#TransInfoTo').bootstrapTable('destroy');
        $('#TransInfoTo').bootstrapTable({
            url:ctx+ '/UserAnalysis/OnlineUserNumber/getTransferCoin',         //請求后台的URL（*）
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
                title: '轉賬人ID',
                align: "center",
                cellStyle :function (value, row, index) {
                    if(value == $("#useridShow").val()){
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
                    if(value == $("#useridShow").val()){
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
                        css:{"color":"#7500b3","font-size":"18px"}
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
                    css:{"color":"#8756d6"}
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
    $("[name='userName']").html("玩家Id: "+ $("#useridShow").val()+ ", 玩家暱稱: " + $("#NickNameShow").val());
    var queryIn2 = TableInit2();
    queryIn2.Init();
});

//設置作弊率
$("#ProModify").unbind().click(function () {
    $('#myModa4').modal('toggle');
    $("#setDescription").val("");
    $("#setProbabilityNum").val("");
    $("#setScoreNum").val("");
    $("[name='userName']").html("");
    $("[name='userName']").html("玩家Id: "+ $("#useridShow").val()+ ", 玩家暱稱: " + $("#NickNameShow").val());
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

    if($("#setProbabilityNum").val() < -1000 || $("#setProbabilityNum").val() > 1000){
        clickautohide(1);
        return;
    }

    //判断为整數
    var teScore= /^-?[0-9]\d*$/;
    if (!teScore.test($("#setScoreNum").val())){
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
        url: ctx+ "/UserAnalysis/OnlineUserNumber/setProbability",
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
        url: ctx+ "/membermanage/MemberManage/setProbability",
        data: {cProbability:$("#setNumPro").val(),UserId:$("#useridShow").val(),NewUser:$("#typeUser").val(),description:$("#setDescriptionPro").val()},
        dataType: "json",
        success: function(data){
            if(data.state == "success"){
                clickautohide(10);
                $('#myModalalPro').modal('close');
                $("#setNumPro").val("");
                $.ajax({
                    type: "post",
                    url: ctx+ "/membermanage/MemberManage/queryControlInfo",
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
        url: ctx+ "/membermanage/MemberManage/setProbability",
        data: {cProbability:"",ctrScore:$("#setNumScore").val(),UserId:$("#useridShow").val(),NewUser:$("#typeUser").val(),description:$("#setDescriptionScore").val()},
        dataType: "json",
        success: function(data){
            if(data.state == "success"){
                clickautohide(10);
                $('#myModalalScore').modal('close');
                $("#setNumScore").val("");
                $.ajax({
                    type: "post",
                    url: ctx+ "/membermanage/MemberManage/queryControlInfo",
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
            UserId:$("#useridShow").val()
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
                //     return changeDateFormat(value)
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
        url: ctx+ "/UserAnalysis/OnlineUserNumber/queryControlInfo",
        dataType: "json",
        data:{UserId:$("#useridShow").val()},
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
            uniqueId: "UserID",                     //每一行的唯一标识，一般为主键列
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
            userId:$("#useridShow").val()
        };
        return temp;
    };
    return oTableInit5;
};

$("#AssociationQuery").unbind().click(function () {
    $('#myModa6').modal('toggle');
    $("[name='userName']").html("");
    $("[name='userName']").html("玩家Id: "+ $("#useridShow").val()+ ", 玩家暱稱: " + $("#NickNameShow").val());
});

