var languageNow = 0;
var exRate = 0;
var decimal = 0;
var prompt = [];
$.ajax({
    type: "post",
    url: ctx + "/usergold/userScoreInfo/language",
    dataType: "json",
    success: function (data) {
        languageNow = data.language;
        exRate = data.exRate;
        decimal = data.decimal;

        if (languageNow == 0){
            prompt = ['非法字符,請輸入正整數!','輸入不能为空!','修改成功!','删除成功!','新增成功!','新增失敗!','非法字符,請輸入-1000~1000的整數!','規則不能為空!','輸入Ip格式有誤!']
        } else {
            prompt = ['Illegal character, please enter a positive integer!','Input cannot be empty!','Modify successfully!','Deleted successfully!','Added successfully!','Added failure!','Please enter -1000~1000 integer!','The rule cannot be empty!','Enter the Ip format is wrong!']
        }

        //1.初始化Table
        var oTable = new TableInit(data.language);
        oTable.Init();
    }
});
//查詢
$("#query").unbind().click(function () {
    var queryInfo = TableInit(languageNow);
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

var TableInit = function (language) {
    //0繁体中文,1英语
    var title=[];
    if (language == 0){
        $("#createNew").html("新增规则");
        $("#IDSet").html("根據賬號設置");
        $("#IPSet").html("根據IP設置");
        $("#MachineNumSet").html("根據機器碼設置");
        $("#modifyInfo").html("修改");
        $("#deleteInfo").html("刪除");
        $("#IDSetCreate").html("根據賬號設置");
        $("#IPSetCreate").html("根據IP設置");
        $("#MachineNumSetCreate").html("根據機器碼設置");
        $("#createInfo").html("新增");

        $("#SetRule").attr("placeholder","根據賬號設置: 如ttt");
        $("#SetRuleCreate").attr("placeholder","根據賬號設置: 如ttt");

        $("#SetPro").attr("placeholder","輸入作弊率(整數)");
        $("#SetRulePro").attr("placeholder","輸入作弊率(整數)");


        $("#SetNum").attr("placeholder","任務量");
        $("#SetNumCreate").attr("placeholder","任務量");

        $("#remark").attr("placeholder","備註");
        $("#remarkCreate").attr("placeholder","備註");


        $(".EN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis")
        })
        title= ['序號','規則類型','包含規則','作弊率','自動黑名單任務量','被控玩家數','備註','添加時間','操作']
    }else if(language == 1){
        $("#createNew").html("New Rule");
        $("#IDSet").html("By Account");
        $("#IPSet").html("By IP");
        $("#MachineNumSet").html("By Device Code");
        $("#modifyInfo").html("Modify");
        $("#deleteInfo").html("Delete");
        $("#IDSetCreate").html("Create By Account");
        $("#IPSetCreate").html("Create By IP");
        $("#MachineNumSetCreate").html("Create By Device Code");
        $("#createInfo").html("Create");

        $("#SetRule").attr("placeholder","According IP: E.g: 47.100.72.235");
        $("#SetRuleCreate").attr("placeholder","According IP: E.g: 47.100.72.235");
        $("#SetPro").attr("placeholder","Enter Cheat Rate(Integer)");
        $("#SetRulePro").attr("placeholder","Enter Cheat Rate(Integer)");

        $("#SetNum").attr("placeholder","Enter Cheat Score(Positive Number)");
        $("#SetNumCreate").attr("placeholder","Enter Cheat Score(Positive Number)");
        $("#remark").attr("placeholder","Remark");
        $("#remarkCreate").attr("placeholder","Remark");


        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })
        title= ['Number','Rule Type','Inclusion Rule','Cheating Rate','Cheating Score','Controlled Players Number','Remarks','Date','Operating']
    }
    var oTableInit = new Object(title);
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/AutoControlSet/AutoControl/getAutoControlSet',         //請求后台的URL（*）
            method: 'get',                      //請求方式（*）
            toolbar: '#toolbar',                //工具按钮用哪个容器
            striped: true,                      //是否显示行间隔色
            cache: false,                       //是否使用缓存，默认为true，所以一般情况下需要設置一下这个属性（*）
            pagination: true,                   //是否显示分页（*）
            sortable: true,                     //是否启用排序
            sortOrder: "asc",                   //排序方式
            // queryParams: oTableInit.queryParams,//传递参數（*）
            sidePagination: "client",           //分页方式：client客户端分页，server服务端分页（*）
            pageNumber:1,                       //初始化加载第一页，默认第一页
            pageSize: 15,                       //每页的记录行數（*）
            pageList: [15, 50, 100, 1000],        //可供選擇的每页的行數（*）
            search: true,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            // strictSearch: true,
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
                field: 'Id',
                title: title[0],
                align: 'center'
            }, {
                field: 'Type',
                title: title[1],
                align: 'center',
                formatter: function (value, row, index) {
                    return exchangeValue(value)
                },
            }, {
                field: 'Value',
                title: title[2],
                align: 'center'
            }, {
                field: 'CtrPro',
                title: title[3],
                align: 'center',

            },{
                field: 'CtrScore',
                title: title[4],
                align: 'center',
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle:{
                    css:{"color":"#957c4e"}
                }
            }, {
                field: 'userNum',
                title: title[5],
                align: 'center',
                sortable : true,

            }, {
                field: 'Remarks',
                title: title[6],
                align: 'center'
            },{
                field: 'addDate',
                title: title[7],
                align: 'center'
            },{
                field: 'button',
                title: title[8],
                align: 'center',
                events:operateEvents,
                formatter:AddFunctionAlty
            }]
        });
    };
    return oTableInit;
};

//管理按钮
function AddFunctionAlty(value,row,index) {
    if (languageNow == 0){
        return[
            '<button id="manager" class="btn btn-primary" data-am-modal="{target: \'#myModal\', closeViaDimmer: 0}" type="button" >編輯</button>'+
            '<button id="details" class="btn btn-primary" style="margin-left: 10px" data-am-modal="{target: \'#myModal3\', closeViaDimmer: 0}" type="button" >詳情</button>'
        ].join("")
    } else {
        return[
            '<button id="manager" class="btn btn-primary" data-am-modal="{target: \'#myModal\', closeViaDimmer: 0}" type="button" >Edit</button>'+
            '<button id="details" class="btn btn-primary" style="margin-left: 10px" data-am-modal="{target: \'#myModal3\', closeViaDimmer: 0}" type="button" >Detail</button>'
        ].join("")
    }
}

//状态判断
window.operateEvents = {
    "click #manager":function(e,value,row,index){
        $("#ID").val(row.Id);
        $("#SetRule").val(row.Value);
        $("#SetNum").val(row.CtrScore);
        $("#remark").val(row.Remarks);
        $("#SetPro").val(row.CtrPro);
        $("input[name='docInlineRadio']").each(function(index, element) {
            if($(this).val()==row.Type){
                $(this).prop("checked",true);
            }
        });
    },
    "click #details":function(e,value,row,index){
        $.ajax({
            type: "post",
            url: ctx+ "/AutoControlSet/AutoControl/queryUserInfo",
            data: {ID:row.Id},
            dataType: "json",
            success:
                function(data){
                var html = "";
                for(var i=0; i<data.length; i++){
                    html += '<tr>'+
                        '<td>'+data[i].UserId+'</td>'+
                        '<td>'+data[i].userAccount+'</td>'+
                        '<td>'+data[i].NickName+'</td>'+
                        '<td>'+data[i].controlNum+'</td>'+
                        '</tr>';
                }
                $("#mainBody").empty().append(html);
            }
        });
    }
}


function exchangeValue(value) {
    if(0 == value){
        if (languageNow == 0){
            return "根據賬號自動設置";
        } else {
            return "Create By Account";
        }
    }else if(1 == value){
        if (languageNow == 0){
            return "根據IP自動設置";
        } else {
            return "Create By IP";
        }
    }else if(2 == value){
        if (languageNow == 0){
            return "根據設備碼自動設置";
        } else {
            return "Create By Device Code";
        }
    }
}

$("#modifyInfo").unbind().click(function () {
    if ($("#SetRule").val() == "" || $("#SetRule").val() == null) {
        clickautohide(2);
        return;
    }

    var teIp = /^((25[0-5]|2[0-4]\d|((1\d{2})|([1-9]?\d)))\.){3}(25[0-5]|2[0-4]\d|((1\d{2})|([1-9]?\d)))$/;
    if($('input:radio[name="InlineRadio"]:checked').val() == 1 && !teIp.test($("#SetRuleCreate").val())){
        clickautohide(10);
        $("#SetRuleCreate").focus();
        return;
    }

    //判断为整數
    var tePro= /^-?[0-9]\d*$/;
    if (!tePro.test($("#SetPro").val()) || $("#SetPro").val() <= -1000 || $("#SetPro").val() >= 0){
        $("#SetPro").focus();
        clickautohide(8);
        return;
    }

    if ($("#SetNum").val() == "" || $("#SetNum").val() == null) {
        $("#SetNum").focus();
        clickautohide(2);
        return;
    }

    if (!isPInt($("#SetNum").val())) {
        $("#SetNum").focus();
        clickautohide(1);
        return;
    }

    $.ajax({
        type: "post",
        url: ctx+ "/AutoControlSet/AutoControl/modifyInfo",
        data: {ID:$("#ID").val(), SetRule:$("#SetRule").val(),SetPro:$("#SetPro").val(),SetNum:$("#SetNum").val(),remark:$("#remark").val(),ControlType:$('input:radio[name="docInlineRadio"]:checked').val()},
        dataType: "json",
        success: function(data){
            clickautohide(3)
            var oTable = new TableInit();
            oTable.Init();
            $('#myModal').modal('close');
        }
    });
});

$("#deleteInfo").unbind().click(function () {
    $.ajax({
        type: "post",
        url: ctx+ "/AutoControlSet/AutoControl/deleteInfo",
        data: {ID:$("#ID").val()},
        dataType: "json",
        success: function(data){
            clickautohide(4)
            var oTable = new TableInit();
            oTable.Init();
            $('#myModal').modal('close');
        }
    });
});

$("#createInfo").unbind().click(function () {
    if ($("#SetRuleCreate").val() == "" || $("#SetRuleCreate").val() == null) {
        clickautohide(9);
        $("#SetRuleCreate").focus();
        return;
    }

    var teIp = /^((25[0-5]|2[0-4]\d|((1\d{2})|([1-9]?\d)))\.){3}(25[0-5]|2[0-4]\d|((1\d{2})|([1-9]?\d)))$/;
    if($('input:radio[name="InlineRadio"]:checked').val() == 1 && !teIp.test($("#SetRuleCreate").val())){
        clickautohide(10);
        $("#SetRuleCreate").focus();
        return;
    }

    //判断为整數
    var tePro= /^-?[0-9]\d*$/;
    if (!tePro.test($("#SetRulePro").val()) || $("#SetRulePro").val() <= -1000 || $("#SetRulePro").val() >= 1000){
        $("#SetRulePro").focus();
        clickautohide(8);
        return;
    }

    if ($("#SetNumCreate").val() == "" || $("#SetNumCreate").val() == null) {
        $("#SetNumCreate").focus();
        clickautohide(2);
        return;
    }

    if (!isPInt($("#SetNumCreate").val())) {
        $("#SetNumCreate").focus();
        clickautohide(1);
        return;
    }

    $.ajax({
        type: "post",
        url: ctx+ "/AutoControlSet/AutoControl/createInfo",
        data: {SetRuleCreate:$("#SetRuleCreate").val(),SetRulePro:$("#SetRulePro").val(),SetNumCreate:$("#SetNumCreate").val(),remarkCreate:$("#remarkCreate").val(),ControlTypeCreate:$('input:radio[name="InlineRadio"]:checked').val()},
        dataType: "json",
        success: function(data){
            if(data.status == "success"){
                clickautohide(6);
                var oTable = new TableInit();
                oTable.Init();
                $('#myModal1').modal('close');
            }else if(data.status == "IpWrong"){
                clickautohide(10);
                $("#SetRuleCreate").focus();
            }else{
                clickautohide(7);
            }
        }
    });
});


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
        case 7:
            tip = prompt[5];
            break;
        case 8:
            tip = prompt[6];
            break;
        case 9:
            tip = prompt[7];
            break;
        case 10:
            tip = prompt[8];
            break;

    }
    ZENG.msgbox.show(tip, i, 3000);
}

function isPInt(str) {
    var g = /^[1-9]*[1-9][0-9]*$/;
    return g.test(str);
}


$("#createNew").unbind().click(function () {
    $("#SetRuleCreate").val("");
    $("#SetNumCreate").val("");
    $("#remarkCreate").val("")
});

$("input[name=InlineRadio]").click(function(){
    switch($("input[name=InlineRadio]:checked").attr("value")){
        case "0":
            if(languageNow == 0){
                $("#SetRuleCreate").prop("placeholder","根據賬號設置: 如ttt");
            }else if(languageNow == 1){
                $("#SetRuleCreate").prop("placeholder","Create By Account: e.g:ttt");
            }
            break;
        case "1":
            if (languageNow == 0){
                $("#SetRuleCreate").prop("placeholder","根據IP設置: 如117.135.0.113");
            }else if(languageNow == 1){
                $("#SetRuleCreate").prop("placeholder","Create By IP: e.g:117.135.0.113");
            }
            break;
        case "2":
            if(languageNow == 0){
                $("#SetRuleCreate").prop("placeholder","根據设备码設置: 如88657521");
            }else if (languageNow == 1){
                $("#SetRuleCreate").prop("placeholder","Create By Device Code:  e.g:88657521");
            }
            break;
        default:
            break;
    }
});
