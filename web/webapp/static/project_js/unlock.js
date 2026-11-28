var languageNow = 0
var exRate = 0;
var decimal = 0;
var prompt = [];

$(".EN").each(function () {
    $(this).removeClass("language-dis").addClass("language-dis")
})

$(".CN").each(function () {
    $(this).removeClass("language-dis").addClass("language-dis")
})
getTotalData();
$.ajax({
    type: "post",
    url: ctx + "/unlock/UserUnlock/language",
    dataType: "json",
    success: function (data) {
        languageNow = data.language
        exRate = data.exRate;
        decimal = data.decimal;

        if (languageNow == 0){
            prompt = [
                "非法字符,請輸入-1000~1000的整數!",
                "未輸入作弊率！",
                "未輸入作弊分數！",
                "非法字符,請輸入正整數!",
                "操作失敗!",
                "設置成功!",
                "設置失敗!",
                "請输入大於零的數(最多保留兩位小數)!"]
        } else {
            prompt = [
                "Please enter -1000~1000 integer!",
                "No cheating rate entered！",
                "No cheating score entered！",
                "Please enter a positive integer!",
                "Operation failure!",
                "Operation success!",
                "Operation failure!",
                "Please enter a number greater than zero (two decimal places at most)!"]
        }

        //1.初始化Table
        var oTable = new TableInit(data.language);
        oTable.Init();
    }
});

//管理按钮
function AddFunctionAltyButton(value,row,index) {
    if (languageNow == 0){
        return[
            '<button id="manager" class="btn btn-success" data-am-modal="{target: \'#myModal\', closeViaDimmer: 0}" type="button" >解鎖</button>'
        ].join("")
    }else if(languageNow == 1){
        return[
            '<button id="manager" class="btn btn-success" data-am-modal="{target: \'#myModal\', closeViaDimmer: 0}" type="button" >Unlock</button>'
        ].join("")
    }
}
//設置作弊率
function aFormatter(value,row,index) {
    return[
        '<a id="managerN"  data-am-modal="{target: \'#myModa4\', closeViaDimmer: 0}" type="button" >'+value+'</a>'
    ].join("")
}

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

    //判断为大於零的小數
    var teScore= /^[+]?(([0-9]\d*[.]?)|(0.))(\d{0,2})?$/;
    if (!teScore.test($("#setScoreNumN").val())){
        clickautohide(13);
        $("#setScoreNumN").focus();
        return;
    }

    $.ajax({
        type: "post",
        url: ctx+ "/usergold/userScoreInfo/setProbability",
        data: {cProbability:$("#setProbabilityNumN").val(),UserId:$("#useridNShow").val(),ctrScore:$("#setScoreNumN").val(),description:$("#setDescriptionN").val(),NewUser:"1"},
        dataType: "json",
        success: function(data){
            if(data.state == "success"){
                clickautohide(10);
                $('#myModa4').modal('close');
                var oTable = new TableInit(languageNow);
                oTable.Init();
            }
        },
        error:function () {
            clickautohide(6);
        }
    });
});


function toPage() {
    var pageNum = $("#pageNum").val();
    if (pageNum) {
        $('#maintable').bootstrapTable('selectPage', parseInt(pageNum));
    }
};

//状态判断
window.operateEvents = {
    "click #manager":function(e,value,row,index){
        $.ajax({
            type: "post",
            url: ctx+ "/unlock/UserUnlock/setUserUnlock",
            dataType: "json",
            data:{UserId:row.UserId},
            success: function(data){
                if(data.state == "SUCCESS"){
                    clickautohide(10);
                }
                var queryInit = TableInit(languageNow);
                queryInit.Init();
            }
        });
    },
    "click #managerN":function(e,value,row,index) {
        $("#useridNShow").val(row.UserId);
    }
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
        case 3:
            tip = prompt[2];
            break;
        case 4:
            tip = prompt[3];
            break;
        case 6:
            tip = prompt[4];
            break;
        case 10:
            tip = prompt[5];
            break;
        case 11:
            tip = prompt[6];
            break;
        case 13:
            tip = prompt[7];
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

$("#unlockServer").unbind().click( function () {
    var ServerId = $("#gamePerformances").val();
    if(ServerId != 0){
        $.ajax({
            type: "post",
            url: ctx+ "/unlock/UserUnlock/setUserUnlocks",
            dataType: "json",
            data:{unlockServer:ServerId},
            success: function(data){
                if(data.state == "SUCCESS"){
                    clickautohide(10);
                }
                var queryInit = TableInit(languageNow);
                queryInit.Init();
            }
        });
    }else{
        clickautohide(12)
    }

});


function getTotalData() {
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/unlock/UserUnlock/querySelectData",
        success: function (result) {
            var htmlSelect = "<option value='0'>請選擇房間</option>";
            if (languageNow == 0){
                htmlSelect = "<option value='0'>請選擇</option>";
                for(var i=0;i<result.length;i++){
                    htmlSelect += '<option value="'+result[i].id+'">'+result[i].ServerName+'</option>';
                }
            } else if(languageNow == 1){
                htmlSelect = "<option value='0'>Choose</option>";
                for(var i=0;i<result.length;i++){
                    htmlSelect += '<option value="'+result[i].id+'">'+result[i].ServerNameEN+'</option>';
                }
            }
            $("#gamePerformances").empty().append(htmlSelect);
        }
    });
}


var TableInit = function (language) {
    //0繁体中文,1英语
    var title=[];
    if (language == 0){
        $("#setDescriptionN").html("點控理由");
        $("#setProbabilityNumN").attr("placeholder","輸入作弊率(整數)");
        $("#setScoreNumN").attr("placeholder","最多保留两位小数");
        $("#setProbabilityN").html("設置");
        $("#unlockServer").html("房間解鎖");

        $(".EN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis")
        })
        title= ['玩家ID','賬號','房間名稱','作弊分數','作弊率','新手作弊分數','新手作弊率','玩家IP','機器碼','日期','操作']
    }else if(language == 1){
        $("#setDescriptionN").html("Cheat Reason");
        $("#setProbabilityNumN").attr("placeholder","Enter Cheat Rate(Integer)");
        $("#setScoreNumN").attr("placeholder","Two decimal places at most");
        $("#setProbabilityN").html("Setting");
        $("#unlockServer").html("Unlock by Room");

        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })
        title= ['User ID','Account','Game Name','Cheating Score','Cheating Rate','Novice Cheating Score','Novice Cheating Rate','IP','Device Code','Date','Operating']
    }
    var oTableInit = new Object(title);
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/unlock/UserUnlock/queryLocker',         //請求后台的URL（*）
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
            // strictSearch: true,
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            height: 750,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "UserId",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [{
                field: 'UserId',
                title: title[0],
                align: 'center',
                events:operateEvents,
                formatter:aFormatter
            }, {
                field: 'Accounts',
                title: title[1],
                align: 'center',
            },{
                field: 'ServerId',
                title: title[2],
                align: 'center',
            }, {
                field: 'cScore',
                title: title[3],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
            },{
                field: 'cProbability',
                title: title[4],
                align: 'center',
            },{
                field: 'NewScore',
                title: title[5],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
            },{
                field: 'NewPro',
                title: title[6],
                align: 'center',
            },{
                field: 'IP',
                title: title[7],
                align: 'center',
                sortable : true,
            }, {
                field: 'Machine',
                title: title[8],
                align: 'center',
                sortable : true,
            }, {
                field: 'CollectDate',
                title: title[9],
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeDateFormat(value)
                },
            },{
                field: 'button',
                title: title[10],
                align: 'center',
                events:operateEvents,
                formatter:AddFunctionAltyButton
            },]
        });
    };

    //得到查詢的参數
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
    var re=/(?=(?!\b)(\d{3})+$)/g; //分割數字 1,000
    text = text.replace(re,",");
    return text;
}




