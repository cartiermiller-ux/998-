var languageNow = 0
var languageDate = 'zh-CN';
$.ajax({
    type: "post",
    url: ctx + "/AnalysisRetention/Analysis/language",
    dataType: "json",
    success: function (data) {
        languageNow = data.language;
        if (languageNow == 0){
            languageDate = 'zh-CN';
        }else if(languageNow == 1){
            languageDate = 'en';
        }
        var oTable = new TableInit(data.language);
        oTable.Init();
        DatetimeBegin(languageDate);
        DatetimeEnd(languageDate);
    }
});
//查詢
$("#query").unbind().click(function () {
    var queryInfo = TableInit();
    queryInfo.Init();
});

//重置查詢框
$("#reset").unbind().click(function () {
    $("#begindate").val(""),
    $("#enddate").val("")
})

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
        language: 'zh-CN',//显示中文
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

        return date.getFullYear() + "-" + month + "-" + currentDate ;
    }
}

function valueModify(value) {
    if(value == null || value == "")
        return;
    return value.toFixed(2) + "%";
}

function cellStyle(value) {
    if(value != null && value != ""){
        return {
            classes: 'text-nowrap another-class',
            css: {"background-color": "rgba(0, 128, 122, 0.28)"}
        }
    }else{
        return {
            classes: 'text-nowrap another-class',
            css: {"background-color": "white"}
        }
    }
}

$("#analysisRetention").unbind().click(function () {
    var oTable = new TableInit(languageNow);
    oTable.Init();
});
$("#analysisRetentionIP").unbind().click(function () {
    var oTableIP = new TableInitIP(languageNow);
    oTableIP.Init();
});
$("#analysisRetentionMachine").unbind().click(function () {
    var oTableMachine = new TableInitMachine(languageNow);
    oTableMachine.Init();
});

var TableInit = function (language) {
    var title=[];
    if (language == 0){
        $("#analysisRetention").html("用戶留存");
        $("#analysisRetentionMachine").html("設備留存");
        $("#analysisRetentionIP").html("IP 留存");
        $("#query").html("查詢");
        $("#query").html("重置");
        $("#begindate").attr("placeholder","開始日期");
        $("#enddate").attr("placeholder","結束日期");

        $(".EN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis")
        })

        title= ['日期','登錄玩家','新增玩家','活躍人數', '1天後','2天後','3天後','4天後','5天後','6天後','7天後','14天後','30天後']
    }else if(language == 1){
        $("#analysisRetention").html("Retention Rate About Account");
        $("#analysisRetentionMachine").html("Retention Rate About Device");
        $("#analysisRetentionIP").html("Retention Rate About IP");
        $("#query").html("Inquire");
        $("#query").html("Reset");
        $("#begindate").attr("placeholder","Start Date");
        $("#enddate").attr("placeholder","End Date");

        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        });

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        });

        title= ['Date','Login Num','Novice Num','Active User Num','1 day later','2 day later','3 day later','4 day later','5 day later','6 day later','7 day later','14 day later','30 day later']
    }
    var oTableInit = new Object(title);
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/AnalysisRetention/Analysis/getAnalysisRetention',         //請求后台的URL（*）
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
            pageSize: 15,                       //每页的记录行數（*）
            pageList: [15, 50, 100, 1000],        //可供選擇的每页的行數（*）
            search: false,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            strictSearch: true,
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            height: 670,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "userid",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [ {
                field: 'everyDay',
                title: title[0],
                align: 'center'
            }, {
                field: 'loginUsers',
                title: title[1],
                align: 'center',
                cellStyle:{
                    css:{"color":"#8756d6"}
                }
            }, {
                field: 'newUser',
                title: title[2],
                align: 'center',
                cellStyle:{
                    css:{"color":"#bd0000"}
                }
            }, {
                field: 'activeuser',
                title: title[3],
                align: 'center',
                cellStyle:{
                    css:{"color":"#28a200"}
                }
            }, {
                field: 'oneDay',
                title: title[4],
                align: 'center',
                formatter:function (value) {
                    return valueModify(value)
                },
                cellStyle:function (value) {
                    return cellStyle(value);
                }
            }, {
                field: 'twoDay',
                title: title[5],
                align: 'center',
                formatter:function (value) {
                    return valueModify(value)
                },
                cellStyle:function (value) {
                    return cellStyle(value);
                }
            }, {
                field: 'threeDay',
                title: title[6],
                align: 'center',
                formatter:function (value) {
                    return valueModify(value)
                },
                cellStyle:function (value) {
                    return cellStyle(value);
                }
            }, {
                field: 'fourDay',
                title: title[7],
                align: 'center',
                formatter:function (value) {
                    return valueModify(value)
                },
                cellStyle:function (value) {
                    return cellStyle(value);
                }
            },{
                field: 'fiveDay',
                title: title[8],
                align: 'center',
                formatter:function (value) {
                    return valueModify(value)
                },
                cellStyle:function (value) {
                    return cellStyle(value);
                }
            },{
                field: 'sixDay',
                title: title[9],
                align: 'center',
                formatter:function (value) {
                    return valueModify(value)
                },
                cellStyle:function (value) {
                    return cellStyle(value);
                }
            },{
                field: 'sevenDay',
                title: title[10],
                align: 'center',
                formatter:function (value) {
                    return valueModify(value)
                },
                cellStyle:function (value) {
                    return cellStyle(value);
                }
            },{
                field: 'fourteenDay',
                title: title[11],
                align: 'center',
                formatter:function (value) {
                    return valueModify(value)
                },
                cellStyle:function (value) {
                    return cellStyle(value);
                }
            },{
                field: 'thirtyDay',
                title: title[12],
                align: 'center',
                formatter:function (value) {
                    return valueModify(value)
                },
                cellStyle:function (value) {
                    return cellStyle(value);
                }
            }]
        });
    };

    //得到查詢的参數
    oTableInit.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            PageSize: params.limit,   //页面大小
            PageIndex: params.offset,  //页码
            begindate:$("#begindate").val(),
            enddate:$("#enddate").val()
    };
        return temp;
    };
    return oTableInit;
};

var TableInitIP = function (language) {
    var title=[];
    if (language == 0){
        $("#initializePass").html("初始化用戶登錄密碼");
        $("#newNickName").attr("placeholder","輸入暱稱");
        $(".EN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis")
        })

        title= ['日期','IP登錄玩家','新增IP玩家','活躍人數', '1天後','2天後','3天後','4天後','5天後','6天後','7天後','14天後','30天後']
    }else if(language == 1){
        $("#initializePass").html("初始化用戶登錄密碼");
        $("#newNickName").attr("placeholder","輸入暱稱");
        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        });

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        });

        title= ['Date','Login By Ip','Novice By Ip','Active User Num','1 day later','2 day later','3 day later','4 day later','5 day later','6 day later','7 day later','14 day later','30 day later']
    }
    var oTableInitIP = new Object(title);
    //初始化Table
    oTableInitIP.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/AnalysisRetention/Analysis/getAnalysisRetentionIP',         //請求后台的URL（*）
            method: 'get',                      //請求方式（*）
            toolbar: '#toolbar',                //工具按钮用哪个容器
            striped: true,                      //是否显示行间隔色
            cache: false,                       //是否使用缓存，默认为true，所以一般情况下需要設置一下这个属性（*）
            pagination: true,                   //是否显示分页（*）
            sortable: true,                     //是否启用排序
            sortOrder: "asc",                   //排序方式
            queryParams: oTableInitIP.queryParams,//传递参數（*）
            sidePagination: "server",           //分页方式：client客户端分页，server服务端分页（*）
            pageNumber:1,                       //初始化加载第一页，默认第一页
            pageSize: 15,                       //每页的记录行數（*）
            pageList: [15, 50, 100, 1000],        //可供選擇的每页的行數（*）
            search: false,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            strictSearch: true,
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            height: 670,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "userid",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [ {
                field: 'everyDay',
                title: title[0],
                align: 'center'
            }, {
                field: 'loginUsers',
                title: title[1],
                align: 'center',
                cellStyle:{
                    css:{"color":"#8756d6"}
                }
            }, {
                field: 'newUser',
                title: title[2],
                align: 'center',
                cellStyle:{
                    css:{"color":"#bd0000"}
                }
            }, {
                field: 'activeuser',
                title: title[3],
                align: 'center',
                cellStyle:{
                    css:{"color":"#28a200"}
                }
            }, {
                field: 'oneDay',
                title: title[4],
                align: 'center',
                formatter:function (value) {
                    return valueModify(value)
                },
                cellStyle:function (value) {
                    return cellStyle(value);
                }
            }, {
                field: 'twoDay',
                title: title[5],
                align: 'center',
                formatter:function (value) {
                    return valueModify(value)
                },
                cellStyle:function (value) {
                    return cellStyle(value);
                }
            }, {
                field: 'threeDay',
                title: title[6],
                align: 'center',
                formatter:function (value) {
                    return valueModify(value)
                },
                cellStyle:function (value) {
                    return cellStyle(value);
                }
            }, {
                field: 'fourDay',
                title: title[7],
                align: 'center',
                formatter:function (value) {
                    return valueModify(value)
                },
                cellStyle:function (value) {
                    return cellStyle(value);
                }
            },{
                field: 'fiveDay',
                title: title[8],
                align: 'center',
                formatter:function (value) {
                    return valueModify(value)
                },
                cellStyle:function (value) {
                    return cellStyle(value);
                }
            },{
                field: 'sixDay',
                title: title[9],
                align: 'center',
                formatter:function (value) {
                    return valueModify(value)
                },
                cellStyle:function (value) {
                    return cellStyle(value);
                }
            },{
                field: 'sevenDay',
                title: title[10],
                align: 'center',
                formatter:function (value) {
                    return valueModify(value)
                },
                cellStyle:function (value) {
                    return cellStyle(value);
                }
            },{
                field: 'fourteenDay',
                title: title[11],
                align: 'center',
                formatter:function (value) {
                    return valueModify(value)
                },
                cellStyle:function (value) {
                    return cellStyle(value);
                }
            },{
                field: 'thirtyDay',
                title: title[12],
                align: 'center',
                formatter:function (value) {
                    return valueModify(value)
                },
                cellStyle:function (value) {
                    return cellStyle(value);
                }
            }]
        });
    };

    //得到查詢的参數
    oTableInitIP.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            PageSize: params.limit,   //页面大小
            PageIndex: params.offset,  //页码
            begindate:$("#begindate").val(),
            enddate:$("#enddate").val()
        };
        return temp;
    };
    return oTableInitIP;
};

var TableInitMachine = function (language) {
    var title=[];
    if (language == 0){
        $("#initializePass").html("初始化用戶登錄密碼");
        $("#newNickName").attr("placeholder","輸入暱稱");
        $(".EN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis")
        })

        title= ['日期','登錄玩家','新增玩家','活躍人數', '1天後','2天後','3天後','4天後','5天後','6天後','7天後','14天後','30天後']
    }else if(language == 1){
        $("#initializePass").html("初始化用戶登錄密碼");
        $("#newNickName").attr("placeholder","輸入暱稱");
        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        });

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        });

        title= ['Date','Login By Device','Novice By Device','Active User Num','1 day later','2 day later','3 day later','4 day later','5 day later','6 day later','7 day later','14 day later','30 day later']
    }
    var oTableInitMachine = new Object(title);
    //初始化Table
    oTableInitMachine.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/AnalysisRetention/Analysis/getAnalysisRetentionMachine',         //請求后台的URL（*）
            method: 'get',                      //請求方式（*）
            toolbar: '#toolbar',                //工具按钮用哪个容器
            striped: true,                      //是否显示行间隔色
            cache: false,                       //是否使用缓存，默认为true，所以一般情况下需要設置一下这个属性（*）
            pagination: true,                   //是否显示分页（*）
            sortable: true,                     //是否启用排序
            sortOrder: "asc",                   //排序方式
            queryParams: oTableInitMachine.queryParams,//传递参數（*）
            sidePagination: "server",           //分页方式：client客户端分页，server服务端分页（*）
            pageNumber:1,                       //初始化加载第一页，默认第一页
            pageSize: 15,                       //每页的记录行數（*）
            pageList: [15, 50, 100, 1000],        //可供選擇的每页的行數（*）
            search: false,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            strictSearch: true,
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            height: 670,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "userid",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [ {
                field: 'everyDay',
                title: title[0],
                align: 'center'
            }, {
                field: 'loginUsers',
                title: title[1],
                align: 'center',
                cellStyle:{
                    css:{"color":"#8756d6"}
                }
            }, {
                field: 'newUser',
                title: title[2],
                align: 'center',
                cellStyle:{
                    css:{"color":"#bd0000"}
                }
            }, {
                field: 'activeuser',
                title: title[3],
                align: 'center',
                cellStyle:{
                    css:{"color":"#28a200"}
                }
            }, {
                field: 'oneDay',
                title: title[4],
                align: 'center',
                formatter:function (value) {
                    return valueModify(value)
                },
                cellStyle:function (value) {
                    return cellStyle(value);
                }
            }, {
                field: 'twoDay',
                title: title[5],
                align: 'center',
                formatter:function (value) {
                    return valueModify(value)
                },
                cellStyle:function (value) {
                    return cellStyle(value);
                }
            }, {
                field: 'threeDay',
                title: title[6],
                align: 'center',
                formatter:function (value) {
                    return valueModify(value)
                },
                cellStyle:function (value) {
                    return cellStyle(value);
                }
            }, {
                field: 'fourDay',
                title: title[7],
                align: 'center',
                formatter:function (value) {
                    return valueModify(value)
                },
                cellStyle:function (value) {
                    return cellStyle(value);
                }
            },{
                field: 'fiveDay',
                title: title[8],
                align: 'center',
                formatter:function (value) {
                    return valueModify(value)
                },
                cellStyle:function (value) {
                    return cellStyle(value);
                }
            },{
                field: 'sixDay',
                title: title[9],
                align: 'center',
                formatter:function (value) {
                    return valueModify(value)
                },
                cellStyle:function (value) {
                    return cellStyle(value);
                }
            },{
                field: 'sevenDay',
                title: title[10],
                align: 'center',
                formatter:function (value) {
                    return valueModify(value)
                },
                cellStyle:function (value) {
                    return cellStyle(value);
                }
            },{
                field: 'fourteenDay',
                title: title[11],
                align: 'center',
                formatter:function (value) {
                    return valueModify(value)
                },
                cellStyle:function (value) {
                    return cellStyle(value);
                }
            },{
                field: 'thirtyDay',
                title: title[12],
                align: 'center',
                formatter:function (value) {
                    return valueModify(value)
                },
                cellStyle:function (value) {
                    return cellStyle(value);
                }
            }]
        });
    };

    //得到查詢的参數
    oTableInitMachine.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            PageSize: params.limit,   //页面大小
            PageIndex: params.offset,  //页码
            begindate:$("#begindate").val(),
            enddate:$("#enddate").val()
        };
        return temp;
    };
    return oTableInitMachine;
};

