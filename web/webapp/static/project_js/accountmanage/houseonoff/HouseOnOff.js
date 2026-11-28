var languageNow = 0;
var prompt = [];
$(function () {
    $.ajax({
        type: "post",
        url: ctx+ "/houseonoff/HouseOnOff/language",
        dataType: "json",
        success: function(data){
            languageNow = data.language;

            if (languageNow == 0){
                prompt = ['操作成功!','操作失敗!']
            } else {
                prompt = ['Operation successful!','Operation failure!']
            }
            //1.初始化Table
            var oTable = new TableInit(languageNow);
            oTable.Init();
        }
    });
});


function toPage() {
    var pageNum = $("#pageNum").val();
    if (pageNum) {
        $('#maintable').bootstrapTable('selectPage', parseInt(pageNum));
    }
}

var TableInit = function (languageNow) {
    var title = [];
    var field = [];
    var onOffChange = [];
    if (languageNow == 0){
        title = ["房间Id","房间名","操作"];
        field = ["ServerNameC"];
        onOffChange = ["开启","關閉"];
    } else if (languageNow == 1){
        title = ["RoomID","RoomName","Operating"];
        field = ["ServerNameEN"];
        onOffChange = ["ON","OFF"];
    }
    var oTableInit = new Object();
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/houseonoff/HouseOnOff/queryHouseInfo',         //请求后台的URL（*）
            method: 'get',                      //请求方式（*）
            toolbar: '#toolbar',                //工具按钮用哪个容器
            striped: true,                      //是否显示行间隔色
            cache: false,                       //是否使用缓存，默认为true，所以一般情况下需要设置一下这个属性（*）
            pagination: true,                   //是否显示分页（*）
            sortable: true,                     //是否启用排序
            sortOrder: "asc",                   //排序方式
            queryParams: oTableInit.queryParams,//传递参数（*）
            sidePagination: "client",           //分页方式：client客户端分页，server服务端分页（*）
            pageNumber:1,                       //初始化加载第一页，默认第一页
            pageSize: 500,                       //每页的记录行数（*）
            pageList: [500],        //可供选择的每页的行数（*）
            search: true,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            // strictSearch: true,
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列数
            clickToSelect: true,                //是否启用点击选中行
            // height: 750,                        //行高，如果没有设置height属性，表格自动根据记录条数觉得表格高度
            uniqueId: "ServerID",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [ {
                field: 'ServerID',
                title: title[0],
                align: 'center',
            }, {
                field: field[0],
                title: title[1],
                align: 'center',
            },{
                field: 'OnOff',
                title: title[2],
                align: 'center',
                formatter:function(value,row, index){
                    var serverId=row.ServerID;
                    if(value==0){
                        return '<input id="create-switch" type="checkbox" name="my-checkbox1" value="'+serverId+'" checked>';
                    }else if(value==1){
                        return '<input id="create-switch" type="checkbox" name="my-checkbox1" value="'+serverId+'" check>';
                    }
                }
            }
            ],
            onLoadSuccess:function(){
                $('[name="my-checkbox1"]').bootstrapSwitch({
                    onText:onOffChange[0],
                    offText:onOffChange[1],
                    onColor:"success",
                    offColor:"danger",
                    size:"small",
                    onSwitchChange:function(event,state){
                        if(state==true){
                            $.ajax({
                                type: "post",
                                url: ctx+ "/houseonoff/HouseOnOff/setServerOnOff",
                                dataType: "json",
                                data:{ServerId:this.value,OnOffStatus:0},
                                success: function(data){
                                    if(data.state == "SUCCESS"){
                                        clickautohide(1);
                                    }else if(data.state == "FAIL"){
                                        clickautohide(2);
                                    }
                                }
                            });
                        }else{
                            $.ajax({
                                type: "post",
                                url: ctx+ "/houseonoff/HouseOnOff/setServerOnOff",
                                dataType: "json",
                                data:{ServerId:this.value,OnOffStatus:1},
                                success: function(data){
                                    if(data.state == "SUCCESS"){
                                        clickautohide(1);
                                    }else if(data.state == "FAIL"){
                                        clickautohide(2);
                                    }
                                }
                            });
                        }
                    }
                })
            }
        });
    };

    //得到查询的参数
    oTableInit.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            PageSize: params.limit,   //页面大小
            PageIndex: params.offset  //页码
        };
        return temp;
    };
    return oTableInit;
};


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
    }
    ZENG.msgbox.show(tip, i, 3000);
}
