/* */
var languageNow = 0;
var prompt = [];
$(function () {
    $.ajax({
        type: "post",
        url: ctx+ "/bugback/BugBack/language",
        dataType: "json",
        success: function(data){
            languageNow = data.language;
            if (languageNow == 0){
                prompt = ['操作成功!','操作失敗!']
            } else if (languageNow == 1) {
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
};


function AddFunctionAltyButton2(value,row,index) {
    var lock = ['<button id="lock" class="btn btn-danger btn-lg"></button>'];
    return lock.join("") ;
}


//状态判断
window.operateEvents = {
    "click #lock":function(e,value,row,index) {
        $.ajax({
            type: "post",
            url: ctx+ "/bugback/BugBack/delRead",
            dataType: "json",
            data: {ID:row.ID,Time:row.time},
            success: function(data){
                clickautohide(1);
                var oTable = new TableInit(languageNow);
                oTable.Init();
            },
            error:function () {
                clickautohide(2);
            }
        });
    },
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
    }
    ZENG.msgbox.show(tip, i, 3000);
}


function DateFormatNow(value) {
    if(value==0){
        return value;
    }
    return value +"%";
}


//转换日期格式(时间戳转换为datetime格式)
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

var TableInit = function (languageNow) {
    var title = [];
    if (languageNow == 0){
        title = ["編號","機器碼","手機號","反饋時間","標題","郵箱","內容","刪除"];
    } else if (languageNow == 1) {
        title = ["NO.","Machine Code","Mobile","Feedback Time","Title","E-mail","Content","Delete"];
    }
    var oTableInit = new Object();
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/bugback/BugBack/loadBug',         //请求后台的URL（*）
            method: 'get',                      //请求方式（*）
            toolbar: '#toolbar',                //工具按钮用哪个容器
            striped: true,                      //是否显示行间隔色
            cache: false,                       //是否使用缓存，默认为true，所以一般情况下需要设置一下这个属性（*）
            pagination: true,                   //是否显示分页（*）
            sortName:"addTime",
            sortable: true,                     //是否启用排序
            sortOrder: "desc",                   //排序方式
            queryParams: oTableInit.queryParams,//传递参数（*）
            sidePagination: "client",           //分页方式：client客户端分页，server服务端分页（*）
            pageNumber:1,                       //初始化加载第一页，默认第一页
            pageSize: 100,                       //每页的记录行数（*）
            pageList: [100, 1000],        //可供选择的每页的行数（*）
            search: true,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            // strictSearch: true,
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列数
            clickToSelect: true,                //是否启用点击选中行
            // height: 750,                        //行高，如果没有设置height属性，表格自动根据记录条数觉得表格高度
            uniqueId: "UserId",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [{
                field: 'RecordID',
                title: title[0],
                width:100 ,
                align:'center',
                switchable:false,
                formatter:function(value,row,index){
                    //return index+1; //序号正序排序从1开始
                    var pageSize=$('#maintable').bootstrapTable('getOptions').pageSize;//通过表的#id 可以得到每页多少条
                    var pageNumber=$('#maintable').bootstrapTable('getOptions').pageNumber;//通过表的#id 可以得到当前第几页
                    return pageSize * (pageNumber - 1) + index + 1;    //返回每条的序号： 每页条数 * （当前页 - 1 ）+ 序号
                }
            },{
                field: 'ID',
                title: title[1],
                align: 'center',
            },{
                field: 'tel',
                title: title[2],
                align: 'center',
            },{
                field: 'time',
                title: title[3],
                align: 'center',
                formatter: function (value, row, index) {
                    return changeDateFormat2(value)
                }
            },{
                field: 'title',
                title: title[4],
                align: 'center',
            },{
                field: 'email',
                title: title[5],
                align: 'center',
            },{
                field: 'info',
                title: title[6],
                align: 'center',
            },{
                field : 'lock',
                title: title[7],
                align: 'center',
                events:operateEvents,
                formatter : AddFunctionAltyButton2
            }],
        });
    };

    //得到查询的参数
    oTableInit.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            PageSize: params.limit,   //页面大小
            PageIndex: params.offset,  //页码
            // sortOrder: params.order,//排序
            // sortName:params.sort,//排序字段
        };
        return temp;
    };
    return oTableInit;
};


function changeNumDateFormat(value) {
    var text = value + "";
    var re=/(?=(?!\b)(\d{3})+$)/g; //分割数字 1,000
    text = text.replace(re,",");
    return text;
}





