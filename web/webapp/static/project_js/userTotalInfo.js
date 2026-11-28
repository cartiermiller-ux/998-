$(function () {
    $(".EN").each(function () {
        $(this).removeClass("language-dis").addClass("language-dis")
    })

    $(".CN").each(function () {
        $(this).removeClass("language-dis").addClass("language-dis")
    })
    $.ajax({
        type: "post",
        url: ctx+ "/queryusertotalnumber/usertotalnumber/language",
        dataType: "json",
        success: function(data){
            //1.初始化Table
            var oTable = new TableInit(data.language);
            oTable.Init();
        }
    });
});

function toPercent(value){
    var str=Number(value*100).toFixed(2);
    str+="%";
    return str;
}

function toPage() {
    var pageNum = $("#pageNum").val();
    if (pageNum) {
        $('#maintable').bootstrapTable('selectPage', parseInt(pageNum));
    }
}

var TableInit = function (language) {
    //0繁体中文,1英语
    var title=[];
    if (language == 0){
        $(".EN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis")
        })
        title= ['日期','今日新增','安卓登錄','蘋果登錄', '累計註冊','獨立設備登錄','獨立IP登錄','遊戲登錄','總登錄','遊戲登錄/總登錄','充值人數','充值人數/總登錄','流失率']
    }else if(language == 1){
        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })
        title= ['Date','New Players','Android Login','IOS Login', 'Cumulative Register','Device Login','IP Login','Game Login','Total Login','Game Login/Total Login','Recharge Number','Recharge Number/Total Login','Loss Rate']
    }
    var oTableInit = new Object(title);
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/queryusertotalnumber/usertotalnumber/getInfo',         //請求后台的URL（*）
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
            pageSize: 15,                       //每页的记录行數（*）
            pageList: [15, 50, 100, 1000],        //可供選擇的每页的行數（*）
            search: true,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            strictSearch: true,
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            height: 620,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "everyDate desc",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [ {
                field: 'everyDate',
                title: title[0],
                align: 'center',
                sortable : true
            }, {
                field: 'newuser',
                title: title[1],
                align: 'center',
                sortable : true
            }, {
                field: 'Androiduser',
                title: title[2],
                align: 'center',
                sortable : true
            }, {
                field: 'iosuser',
                title: title[3],
                align: 'center',
                sortable : true
            }, {
                field: 'cumulation',
                title: title[4],
                align: 'center',
                sortable : true
            }, {
                field: 'machineNumRe',
                title: title[5],
                align: 'center',
                sortable : true
            }, {
                field: 'IpRe',
                title: title[6],
                align: 'center',
                sortable : true
            },{
                field: 'todayUser',
                title: title[7],
                align: 'center',
                sortable : true
            },{
                field: 'totalNum',
                title: title[8],
                align: 'center',
                sortable : true
            },{
                field: 'Percent',
                title: title[9],
                align: 'center',
                sortable : true,
                formatter:function (value, row, index) {
                    return toPercent(value)
                },
            },{
                field: 'transferNum',
                title: title[10],
                align: 'center',
                sortable : true,
            },{
                field: 'tranPercent',
                title: title[11],
                align: 'center',
                sortable : true,
                formatter:function (value, row, index) {
                    return toPercent(value)
                },
            },{
                field: 'churn',
                title: title[12],
                align: 'center',
                sortable : true,
                formatter:function (value, row, index) {
                    return toPercent(value)
                },
            }
            ]
        });
    };

    //得到查詢的参數
    oTableInit.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            PageSize: params.limit,   //页面大小
            PageIndex: params.offset  //页码
        };
        return temp;
    };
    return oTableInit;
};