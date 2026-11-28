var languageNow = 0
var languageDate = 'zh-CN';
var exRate = 0;
var decimal = 0;
var prompt = []
//1.初始化Table
$.ajax({
    type: "post",
    url: ctx + "/userAnalysis/HouseManage/language",
    dataType: "json",
    success: function (data) {
        languageNow = data.language
        exRate = data.exRate;
        decimal = data.decimal;
        if (languageNow == 0){
            languageDate = 'zh-CN';
            prompt = ['非法字符,請輸入整數或小數!','未輸入調控分數!','查詢成功!','操作成功!','操作失敗,調整值超過最大限額!',
                '調整失敗!','調整成功!','配置拉取錯誤!','更新配置成功!','更新配置失敗!','請選擇遊戏!','關閉成功!','關閉失敗!']
        }else if(languageNow == 1){
            languageDate = 'en';
            prompt = ['Please enter number!','No input control score!','Query successful!','Operation successful!','Operation fails, adjust the value more than limit!',
                'Operation failure!','Operation successful!','Configuration error!','Update configuration successful!','Update configuration failed!','No Game Room!','Closed successfully!','Closed failure!']
        }
        var oTable = new TableInit(data.language);
        oTable.Init();
        DatetimeBegin(languageDate);
        getTotalData();
    }
});

$("#ModifyTaxBalance").change(function () {
  $.ajax({
      type: "post",
      url: ctx+ "/userAnalysis/HouseManage/ModifyTaxBalance",
      dataType: "json",
      data:{ServerId:$("#ServerId").val(),ModifyTaxNum:$("#ModifyTaxBalance").val()},
      success: function(data){
            if(data.status == "success"){
                $("#ModifyNumber").val("");
            }else if(data.status == "failure"){
            }
      }
  });
})

function InitMove() {
    var $document = $(document);
    var selector = '[data-rangeslider]';
    var $inputRange = $(selector);

    function valueOutput(element) {
        var value = (element.value*0.01).toFixed(2) + "%";
        var output = element.parentNode.getElementsByTagName('output')[0];

        var sValue = element.value;
        var sOutput = element.parentNode.getElementsByTagName('span')[0];
        output.innerHTML = value;
        sOutput.innerHTML = sValue;
    }

// Initial value output
    for(var i = $inputRange.length - 1; i >= 0; i--) {
        valueOutput($inputRange[i]);
    };

// Update value output
    $document.on('input', selector, function(e) {
        valueOutput(e.target);
    });

// Initialize the elements
    $inputRange.rangeslider({
        polyfill: false
    });

// Example functionality to demonstrate programmatic value changes
    $document.on('click', '#js-change-value button', function(e) {
        var $inputRange = $('input[type="range"]', e.target.parentNode);
        var value = $('input[type="text"]', e.target.parentNode)[0].value;
        if(value == ""){
            return
        }
        $inputRange
            .val(value)
            .change();
    });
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

        return date.getFullYear() + "-" + month + "-" + currentDate + " " + hours +":"+ minutes;
    }
}

function toPage() {
    var pageNum = $("#pageNum").val();
    if (pageNum) {
        $('#maintable').bootstrapTable('selectPage', parseInt(pageNum));
    }
}

function DatetimeBegin(languageDate) {
    $('#datetimepicker1').datetimepicker({
        language: languageDate,//显示中文
        format: 'yyyy-mm-dd',//显示格式
        minView: "month",//設置只显示到月份
        initialDate: new Date(),
        autoclose: true,//选中自动關閉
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

function changeNumDate(value) {
    if(value == null || value == ""){
        value = 0;
    }
    var text = (value * 100).toFixed(2) + "%";
    return text;
}

function getTotalData() {
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/userAnalysis/HouseManage/querySelectData",
        success: function (result) {
            var htmlSelect = "";
            if (languageNow == 0){
                htmlSelect = "<option value='0'>全部房间</option>";
                for(var i=0;i<result.length;i++){
                    htmlSelect += '<option value="'+result[i].GameID+'">'+result[i].ServerName+'</option>';
                }
            } else if(languageNow == 1){
                htmlSelect = "<option value='0'>All GameRoom</option>";
                for(var i=0;i<result.length;i++){
                    htmlSelect += '<option value="'+result[i].GameID+'">'+result[i].ServerNameEN+'</option>';
                }
            }
            $("#homeChange").empty().append(htmlSelect);
        }
    });
}

$("#updateText").unbind().click(function () {
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/userAnalysis/HouseManage/updateText",
        dataType: "json",
        data:{GameID:$("#homeChange").val()},
        success: function (data) {
            if(data.status == "success"){
                clickautohide(10);
            }else{
                clickautohide(11);
            }
        }
    });
});

$("#offServer").unbind().click(function () {
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/userAnalysis/HouseManage/closeServer",
        dataType: "json",
        success: function (data) {
            if(data.status == "success"){
                $('#myModal6').modal('hide');
                clickautohide(13);
            }else{
                clickautohide(14);
            }
        }
    });
});


var TableInit = function (language) {
    var title=[];
    if (language == 0){
        $(".EN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis")
        })
        $("#updateText").html("更新配置");
        $("#closeServer").html("一鍵關服");
        $("#PoolChangeNum1").attr("placeholder","請輸入控制分數");
        $("#PoolChangeNum2").attr("placeholder","請輸入控制分數");
        $("#PoolChangeNum3").attr("placeholder","請輸入控制分數");
        $("#makeSure1").html("確 定");
        $("#cancel1").html("取 消");
        $("#begindate").attr("placeholder","日期查詢");
        $("#PoolBalanceChange").attr("placeholder","請輸入正整數修改值");
        $("#ModifyPoolLine").html("修改");

        $("#query").html("查詢");
        $("#reset").html("重置");
        $("#ModifyPoolBalance").html("修改");
        $("#ModifyPoolMiddleLine").html("請輸入正整數修改值");
        $("#offServer").html("確認");

        title= ['房間Id','房間名','當月總輸贏','今日輸贏','今日稅收','彩池1','彩池2','彩池3','血池平衡值','血池當前值1','血池當前值2','血池當前值3','當日吃分','當日吐分','吞吐率','操作']
    }else if(language == 1){
        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        });

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        });
        $("#updateText").html("Update Configuration");
        $("#closeServer").html("Close All Service");
        $("#PoolChangeNum1").attr("placeholder","Enter Control Score");
        $("#PoolChangeNum2").attr("placeholder","Enter Control Score");
        $("#PoolChangeNum3").attr("placeholder","Enter Control Score");
        $("#makeSure1").html("Confirm");
        $("#cancel1").html("Cancel");
        $("#begindate").attr("placeholder","Query Date");
        $("#ModifyPoolBalance").html("Modify");

        $("#query").html("Inquire");
        $("#reset").html("Reset");
        $("#PoolBalanceChange").attr("placeholder","Please Enter a positive integer value");
        $("#ModifyPoolMiddleLine").attr("placeholder","Please Enter a positive integer value");
        $("#ModifyPoolLine").html("Modify");
        $("#offServer").html("Confirm");

        title= ['Server Id','Game Name','Total Win/Loss Month','Today Win/Loss','Today Tax','Golden Pool1','Golden Pool2','Golden Pool3','Stock Middle Line','Stock 1','Stock 2',
            'Stock 3','Eat Score Today','Spit Score Today','Throughput','Operating']
    }
    var oTableInit = new Object(title);
    //初始化Table
    oTableInit.Init = function () {
        $('#maintable').bootstrapTable('destroy');
        $('#maintable').bootstrapTable({
            url:ctx+ '/userAnalysis/HouseManage/queryHouseInfo',         //請求后台的URL（*）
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
            pageSize: 200,                       //每页的记录行數（*）
            pageList: [200],        //可供選擇的每页的行數（*）
            search: true,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            // height: 750,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "ServerId",                     //每一行的唯一标识，一般为主键列
            showToggle:false,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [ {
                field: 'ServerId',
                title: title[0],
                align: 'center',
                sortable : true
            }, {
                field: 'SerName',
                title: title[1],
                align: 'center',
                sortable : true
            }, {
                field: 'TotalWinLose',
                title: title[2],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle :function (value, row, index) {
                    if(value >=0){
                        return {
                            css:{"color":"#bd0000","font-size":"18px"}
                        }
                    }else if(value < 0){
                        return {
                            css:{"color":"#28a200","font-size":"18px"}
                        }
                    }
                },

            }, {
                field: 'TodayWinLose',
                title: title[3],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle :function (value, row, index) {
                    if(value >=0){
                        return {
                            css:{"color":"#bd0000","font-size":"18px"}
                        }
                    }else if(value < 0){
                        return {
                            css:{"color":"#28a200","font-size":"18px"}
                        }
                    }
                },
            }, {
                field: 'TodayTax',
                title: title[4],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            }, {
                field: 'handsel',
                title: title[5],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            }, {
                field: 'handsel2',
                title: title[6],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            }, {
                field: 'handsel3',
                title: title[7],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            }, {
                field: 'balanceLine',
                title: title[8],
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            }, {
                field: 'jackNow',
                title: title[9],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            }, {
                field: 'jackNow2',
                title: title[10],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            }, {
                field: 'jackNow3',
                title: title[11],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                }
            }, {
                field: 'RoomChi',
                title: title[12],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle :function (value, row, index) {
                    if(value >=0){
                        return {
                            css:{"color":"#bd0000","font-size":"18px"}
                        }
                    }else if(value < 0){
                        return {
                            css:{"color":"#28a200","font-size":"18px"}
                        }
                    }
                },
            },{
                field: 'RoomTu',
                title: title[13],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle :function (value, row, index) {
                    if(value >=0){
                        return {
                            css:{"color":"#bd0000","font-size":"18px"}
                        }
                    }else if(value < 0){
                        return {
                            css:{"color":"#28a200","font-size":"18px"}
                        }
                    }
                },
            },{
                field: 'Throughput',
                title: title[14],
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDate(value)
                }
            }, {
                field: 'button',
                title: title[15],
                align: 'center',
                events:operateEvents,
                formatter:AddFunctionAlty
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

var TableInit1 = function (data,language) {
    var title=[];
    if (language == 0){
        $(".EN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis")
        })

        title= ['操作時間','操作人员','控制值','控制值汇總']
    }else if(language == 1){
        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        });

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        });

        title= ['Operating Date','operator','Control Score','Total Control Score']
    }
    var oTableInit1 = new Object(title);
    //初始化Table
    oTableInit1.Init = function () {
        $('#poolControlHistory').bootstrapTable('destroy');
        $('#poolControlHistory').bootstrapTable({
            data:data,         //請求后台的URL（*）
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
            // strictSearch: true,
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            // height: 750,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "InOutDate",                     //每一行的唯一标识，一般为主键列
            // showToggle:true,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [ {
                field: 'InOutDate',
                title: title[0],
                align: 'center',
                sortable : true,
                formatter: function (value, row, index) {
                    return changeDateFormat(value)
                }
            }, {
                field: 'conName',
                title: title[1],
                align: 'center',
                sortable : true
            }, {
                field: 'InOut',
                title: title[2],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle :function (value, row, index) {
                    if(value >=0){
                        return {
                            css:{"color":"#bd0000","font-size":"18px"}
                        }
                    }else if(value < 0){
                        return {
                            css:{"color":"#28a200","font-size":"18px"}
                        }
                    }
                },

            }, {
                field: 'InOutTotal',
                title: title[3],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle :function (value, row, index) {
                    if(value >=0){
                        return {
                            css:{"color":"#bd0000","font-size":"18px"}
                        }
                    }else if(value < 0){
                        return {
                            css:{"color":"#28a200","font-size":"18px"}
                        }
                    }
                },
            }]
        });
    };

    //得到查詢的参數
    oTableInit1.queryParams = function (params) {
        var temp = {   //这里的键的名字和控制器的变量名必须一直，这边改动，控制器也需要改成一样的
            PageSize: params.limit,   //页面大小
            PageIndex: params.offset  //页码
        };
        return temp;
    };
    return oTableInit1;
};

function changeNumDateFormat(value) {
    if(value == null || value == ""){
        value =0;
    }
    var text = value + "";
    var re=/(?=(?!\b)(\d{3})+$)/g; //分割數字 1,000
    text = text.replace(re,",");
    return text;
}

function changeNumDate(value) {
    if(value == null || value == ""){
        value = 0;
    }
    var text = (value * 100).toFixed(2) + "%";
    return text;
}

$('#switchOnOff').bootstrapSwitch({ onSwitchChange:function(){
        $.ajax({
            type: "post",
            url: ctx+ "/userAnalysis/HouseManage/NewUserOpenOff",
            dataType: "json",
            data:{ServerId:$("#ServerId").val(),userOpenOffStatus:$('#switchOnOff').bootstrapSwitch("state")},
            success: function(data){
                if(data.status == "success"){
                    clickautohide(8);
                }else if(data.status == "failure"){
                    clickautohide(7);
                }
            }
        });
    } });

//管理按钮
function AddFunctionAlty(value,row,index) {
    if (languageNow == 0){
        return[
            '<button id="PoolControl" CLASS="btn btn-warning"  data-am-modal="{target: \'#myModal1\', closeViaDimmer: 0}" type="button" >血池控制</button>' +
            '<button id="PoolChange" CLASS="btn btn-primary" style="margin-left: 5px;margin-top: 2px" data-am-modal="{target: \'#myModal3\', closeViaDimmer: 0}" type="button" >血池變化</button>' +
            '<button id="ThroughputHistory" CLASS="btn btn-primary" style="margin-left: 5px;margin-top: 2px" data-am-modal="{target: \'#myModal4\', closeViaDimmer: 0}" type="button" >歷史吞吐</button>' +
            '<button id="PoolControlHistory" CLASS="btn btn-primary" style="margin-left: 5px;margin-top: 2px" data-am-modal="{target: \'#myModal2\', closeViaDimmer: 0}" type="button" >血池控制歷史</button>'+
            '<button id="ModifyConfiguration" CLASS="btn btn-danger" style="margin-left: 5px;margin-top: 2px" data-am-modal="{target: \'#myModal5\', closeViaDimmer: 0}" type="button" >修改配置</button>'
        ].join("")
    } else if (languageNow == 1){
        return[
            '<button id="PoolControl" CLASS="btn btn-warning"  data-am-modal="{target: \'#myModal1\', closeViaDimmer: 0}" type="button" >Stock Control</button>' +
            '<button id="PoolChange" CLASS="btn btn-primary" style="margin-left: 5px;margin-top: 2px" data-am-modal="{target: \'#myModal3\', closeViaDimmer: 0}" type="button" >Stock Change Record</button>' +
            '<button id="ThroughputHistory" CLASS="btn btn-primary" style="margin-left: 5px;margin-top: 2px" data-am-modal="{target: \'#myModal4\', closeViaDimmer: 0}" type="button" >Swallow/Spit Record</button>' +
            '<button id="PoolControlHistory" CLASS="btn btn-primary" style="margin-left: 5px;margin-top: 2px" data-am-modal="{target: \'#myModal2\', closeViaDimmer: 0}" type="button" >Stock Control Record</button>'+
            '<button id="ModifyConfiguration" CLASS="btn btn-danger" style="margin-left: 5px;margin-top: 2px" data-am-modal="{target: \'#myModal5\', closeViaDimmer: 0}" type="button" >Change Setting</button>'
        ].join("")
    }
}

//状态判断
window.operateEvents = {
    "click #PoolControl":function(e,value,row,index){
        $(".Game-Name").html("");
        $(".Game-Name").html(row.SerName);
        $("#ServerId").val("");
        $("#ServerId").val(row.ServerId);
        $("#PoolChangeNum").val("");
        $("#fixval").html("");
        $("#coinWord").val("");
    },
    "click #PoolControlHistory":function(e,value,row,index){
        $(".Game-Name").html("");
        $(".Game-Name").html(row.SerName);
        PoolControlHis(row.ServerId);
    },
    "click #PoolChange":function(e,value,row,index){
        $(".Game-Name").html("");
        $(".Game-Name").html(row.SerName);
        $("#ServerId").val("");
        crline1ePictrue(row.ServerId);
        $("#ServerId").val(row.ServerId);
    },
    "click #ThroughputHistory":function(e,value,row,index){
        $(".Game-Name").html("");
        $(".Game-Name").html(row.SerName);
        $("#ServerId").val("");
        $("#ServerId").val(row.ServerId);
        ThroughputHistoryGet();
    },
    "click #ModifyConfiguration":function(e,value,row,index){
        $(".Game-Name").html("");
        $(".Game-Name").html(row.SerName);
        $("#PoolBalanceChange").val("");
        $("#ModifyPoolMiddleLine").val("");
        $("#fixval1").html("");
        $("#fixval2").html("");
        $("#ServerId").val("");
        $("#ServerId").val(row.ServerId);
        $.ajax({
            type: "post",
            url: ctx+ "/userAnalysis/HouseManage/InofoTaxBalance",
            dataType: "json",
            data:{ServerId:row.ServerId},
            success: function(data){
                InitMove();
                $("#ModifyTaxBalance").attr("value","0");
                if(data.status == "success"){
                    $("#ModifyTaxBalance").val(data.revenue).change();
                    $("#PoolBalanceNow").attr("value",changeNumDateFormat(data.balanceLine));
                    $("#PoolMiddleLineNow").attr("value",changeNumDateFormat(data.midLine));
                    if(data.newuserCtrl == 1){
                       $("#switchOnOff").bootstrapSwitch('state',true);
                    }else if(data.newuserCtrl == 0){
                        $("#switchOnOff").bootstrapSwitch('state',false);
                    }

                }else if(data.status == "failure"){
                    InitMove();
                    $("#ModifyTaxBalance").val(data.revenue).change();
                    $("#PoolBalanceNow").attr("value",changeNumDateFormat(data.balanceLine));
                    $("#PoolMiddleLineNow").attr("value",changeNumDateFormat(data.midLine));
                    clickautohide(9)
                }
            }
        });
    }
}

function PoolControlHis(ServerId){
    $.ajax({
        type: "post",
        url: ctx+ "/userAnalysis/HouseManage/queryPoolChangeInfo",
        dataType: "json",
        data:{ServerId:ServerId},
        success: function(data){
            var Table1 = new TableInit1(data,languageNow);
            Table1.Init();
            $('#myModa2').modal('toggle');
        }
    });
}


$("#makeSure1").unbind().click(function () {
    //判断不为空
    if($("#PoolChangeNum1").val() == null || $("#PoolChangeNum1").val() ==""){
        $("#PoolChangeNum1").val(0);
    }
    if($("#PoolChangeNum2").val() == null || $("#PoolChangeNum2").val() ==""){
        $("#PoolChangeNum2").val(0);
    }
    if($("#PoolChangeNum3").val() == null || $("#PoolChangeNum3").val() ==""){
        $("#PoolChangeNum3").val(0);
    }

    //判断为小數
    var tePro= /^[-|+]?(([0-9]\d*[.]?)|(0.))(\d{0,2})?$/;
    if (!tePro.test($("#PoolChangeNum1").val())){
        clickautohide(1);
        $("#PoolChangeNum1").focus();
        return;
    }
    if (!tePro.test($("#PoolChangeNum2").val())){
        clickautohide(1);
        $("#PoolChangeNum2").focus();
        return;
    }
    if (!tePro.test($("#PoolChangeNum3").val())){
        clickautohide(1);
        $("#PoolChangeNum3").focus();
        return;
    }

    if($("#PoolChangeNum1").val() > 300000000 && $("#PoolChangeNum1").val() < -300000000){
        clickautohide(6);
        $("#PoolChangeNum1").focus();
        return;
    }
    if($("#PoolChangeNum2").val() > 300000000 && $("#PoolChangeNum2").val() < -300000000){
        clickautohide(6);
        $("#PoolChangeNum2").focus();
        return;
    }
    if($("#PoolChangeNum3").val() > 300000000 && $("#PoolChangeNum3").val() < -300000000){
        clickautohide(6);
        $("#PoolChangeNum3").focus();
        return;
    }

    $.ajax({
        type: "post",
        url: ctx+ "/userAnalysis/HouseManage/modifyPoolNum",
        dataType: "json",
        data:{ServerId:$("#ServerId").val(),PoolChangeNum1:$("#PoolChangeNum1").val(),PoolChangeNum2:$("#PoolChangeNum2").val(),PoolChangeNum3:$("#PoolChangeNum3").val()},
        success: function(data){
            if(data.status == "success"){
                clickautohide(4);
                var oTable = new TableInit();
                oTable.Init();
                $('#myModal').modal('close');
            }else if(data.status == "failure"){
                clickautohide(6);
            }
        }
    });
});

$("#ModifyPoolBalance").unbind().click(function () {
    //判断不为空
    if($("#PoolBalanceChange").val() == null || $("#PoolBalanceChange").val() ==""){
        $("#PoolBalanceChange").focus();
        clickautohide(2);
        return;
    }

    //判断为整數
    var tePro= /^-?[0-9]\d*$/;
    if (!tePro.test($("#PoolBalanceChange").val())){
        clickautohide(1);
        return;
    }

    $.ajax({
        type: "post",
        url: ctx+ "/userAnalysis/HouseManage/modifyPoolBalance",
        dataType: "json",
        data:{ServerId:$("#ServerId").val(),PoolBalanceChange:$("#PoolBalanceChange").val()},
        success: function(data){
            if(data.status == "success"){
                clickautohide(4);
                $("#PoolBalanceNow").val(changeNumDateFormat($("#PoolBalanceChange").val()));
                $("#PoolBalanceChange").val("");
                $("#fixval1").html("");
                var oTable = new TableInit();
                oTable.Init();
            }else if(data.status == "failure"){
                clickautohide(6);
            }
        }
    });
});

$("#ModifyPoolLine").unbind().click(function () {
    //判断不为空
    if($("#ModifyPoolMiddleLine").val() == null || $("#ModifyPoolMiddleLine").val() ==""){
        $("#ModifyPoolMiddleLine").focus();
        clickautohide(2);
        return;
    }

    //判断为整數
    var tePro= /^-?[0-9]\d*$/;
    if (!tePro.test($("#ModifyPoolMiddleLine").val())){
        clickautohide(1);
        return;
    }

    $.ajax({
        type: "post",
        url: ctx+ "/userAnalysis/HouseManage/modifyPoolMiddleLine",
        dataType: "json",
        data:{ServerId:$("#ServerId").val(),ModifyPoolMiddleLine:$("#ModifyPoolMiddleLine").val()},
        success: function(data){
            if(data.status == "success"){
                clickautohide(4);
                var oTable = new TableInit();
                oTable.Init();
                $("#PoolMiddleLineNow").val(changeNumDateFormat($("#ModifyPoolMiddleLine").val()));
                $("#ModifyPoolMiddleLine").val("");
                $("#fixval2").html("");
            }else if(data.status == "failure"){
                clickautohide(6);
            }
        }
    });
});

$(".inputElem").keyup(function(event){
    var txt = $(this).val();
    var keyCode = event.which;
    if (txt.length<=0) {
        $("#fixval").hide();
    }else{
        if (txt.substring(0,1) !== "-" || keyCode==32){//判断輸入类型，并去除空格
            if($.isNumeric(txt) !== true){
                $(this).val( txt.slice(0,-1) );  //截掉非數字和空格
                return false;
            }
        }
        var re=/(?=(?!\b)(\d{3})+$)/g; //分割數字 1,000
        txt = txt.replace(re,",");
        $("#fixval").html(txt).show();
    }
});

$(".inputElem1").keyup(function(event){
    var txt = $(this).val();
    var keyCode = event.which;
    if (txt.length<=0) {
        $("#fixval1").hide();
    }else{
        if (txt.substring(0,1) !== "-" || keyCode==32){//判断輸入类型，并去除空格
            if($.isNumeric(txt) !== true){
                $(this).val( txt.slice(0,-1) );  //截掉非數字和空格
                return false;
            }
        }
        var re=/(?=(?!\b)(\d{3})+$)/g; //分割數字 1,000
        txt = txt.replace(re,",");
        $("#fixval1").html(txt).show();
    }
});

$(".inputElem2").keyup(function(event){
    var txt = $(this).val();
    var keyCode = event.which;
    if (txt.length<=0) {
        $("#fixval2").hide();
    }else{
        if (txt.substring(0,1) !== "-" || keyCode==32){//判断輸入类型，并去除空格
            if($.isNumeric(txt) !== true){
                $(this).val( txt.slice(0,-1) );  //截掉非數字和空格
                return false;
            }
        }
        var re=/(?=(?!\b)(\d{3})+$)/g; //分割數字 1,000
        txt = txt.replace(re,",");
        $("#fixval2").html(txt).show();
    }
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
        case 11:
            tip = prompt[9];
            break;
        case 12:
            tip = prompt[10];
            break;
        case 13:
            tip = prompt[11];
            break;
        case 14:
            tip = prompt[12];
            break;
    }
    ZENG.msgbox.show(tip, i, 3000);
}


function picture(list0,list1,list2,time,title) {
    var nameList = [];
    if(languageNow == 0){
        nameList = ['库存1','库存2','库存3'];
    }else if(languageNow == 1){
        nameList = ['Stock1','Stock2','Stock3'];
    }
    var myChart = echarts.init(document.getElementById("PoolChangeNumInfo"));
    var option = {
        title: {
            text:title,
            textStyle:{
                //文字颜色
                color:'#7658b9',
            }
        },
        tooltip : {
            trigger: 'axis',
            position:function(p){ //其中p为当前鼠标的位置
                return [p[0] + 10, p[1] - 10];
            },
            extraCssText:'width:200px;height:150px;background:#7658b9;'
        },
        legend: {
            color:['#ca3b3c','#3329a9','#69A935'],
            data:nameList,
            textStyle: {
                color: '#7658b9'
            }
        },
        toolbox: {
            show : true,
            orient:"horizontal",                        //工具栏 icon 的布局朝向'horizontal' 'vertical'
            showTitle:true,
            feature : {
                dataZoom : {
                    show: true,
                    yAxisIndex:false,
                    title : {
                        dataZoom : '区域缩放',
                        dataZoomReset : '区域缩放后退'
                    },
                },
                restore : {
                    show : true,
                    title : '还原',
                },
            }
        },
        grid: {
            left: '2%',
            right: '10%',
            bottom: '3%',
            containLabel: true
        },
        xAxis:  {
            type: 'category',
            boundaryGap: false,
            data: time,
            axisLine:{
                lineStyle:{
                    color:'#7658b9',
                }
            },
        },
        yAxis: {
            type: 'value',
            axisLine:{
                lineStyle:{
                    color:'#7658b9',
                }
            },
            splitLine:{
                show:true,
                lineStyle:{
                    color:'#7658b9',
                }
            }
        },
        calculable : true,
        dataZoom: {
            show: true,
            realtime : true,
            start: 0,
            end:100,
            backgroundColor:"rgba(47,69,84,0)",  //组件的背景颜色
            type: 'inside',                         //slider表示有滑动块的，inside表示内置的
            fillerColor:"rgba(167,183,204,0.4)",  //选中范围的填充颜色。
            filterMode: 'filter',
            zoomOnMouseWheel:true,
        },
        series: [
            {
                name:nameList[0],
                type:'line',
                data:list0,
                itemStyle:{
                    normal:{
                        lineStyle:{
                            width:3,
                            type:'solid',  //'dotted'虚线 'solid'实线
                            color:'red'
                        }
                    }
                },
            },
            {
                name:nameList[1],
                type:'line',
                data:list1,
                itemStyle:{
                    normal:{
                        lineStyle:{
                            width:3,
                            type:'solid',  //'dotted'虚线 'solid'实线
                            color:'blue'
                        }
                    }
                },
            },
            {
                name:nameList[2],
                type:'line',
                data:list2,
                itemStyle:{
                    normal:{
                        lineStyle:{
                            width:3,
                            type:'solid',  //'dotted'虚线 'solid'实线
                            color:'green'
                        }
                    }
                },
            }
        ]
    };
    myChart.setOption(option);
}


function crline1ePictrue(poolServerId) {
    $.ajax({
        type : "POST",  //提交方式
        url : ctx+"/userAnalysis/HouseManage/lakeFile",//路径
        data : {poolServerId:poolServerId,dateTime:$("#begindate").val()},//數据，这里使用的是Json格式进行传输
        success : function(result) {//返回數据根據结果进行相应的处理
            // var balanceLine = 0;
            for(var i=0;i<result.length;i++){
                if(Object.keys(result[i]).length > 1){
                    poolChangeInfo(result.slice(i,result.length));
                    break;
                }
                // else{
                //     balanceLine = result[0].balanceLine;
                // }
            }
            var list0 = [];
            var list1 = [];
            var list2 = [];
            var listDate = [];
            var ServerName = "";
            for(var i=0;i<result.length;i++){
                if(Object.keys(result[i]).length > 1){
                    list0.push((Number(result[i].poolNum1)/exRate).toFixed(decimal));
                    list1.push((Number(result[i].poolNum2)/exRate).toFixed(decimal));
                    list2.push((Number(result[i].poolNum3)/exRate).toFixed(decimal));
                    listDate.push(result[i].DateRecord);
                    ServerName = result[i].ServerNameC
                }
            }
            picture(list0,list1,list2,listDate,ServerName);
        }
    });
}

function poolChangeInfo(data) {
    var oTable2 = new TableInit2(data,languageNow);
    oTable2.Init();
}

$("#query").unbind().click(function () {
    crline1ePictrue($("#ServerId").val());
    $("#begindate").val("");
});

//重置查詢框
$("#reset").unbind().click(function () {
    $("#begindate").val("");
})

function ThroughputHistoryGet(){
    $.ajax({
        type: "POST",  //提交方式
        url: ctx + "/userAnalysis/HouseManage/queryThroughputHistory",//路径
        data: {ServerId: $("#ServerId").val()},//數据，这里使用的是Json格式进行传输
        success: function (result) {//返回數据根據结果进行相应的处理
            var oTable3 = new TableInit3(result,languageNow);
            oTable3.Init();
        }
    });
}

//库存變化记录
var TableInit2 = function (data,language) {
    var title=[];
    if (language == 0){
        $(".EN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis")
        })

        title= ['記錄時間','庫存1','庫存2','庫存3']
    }else if(language == 1){
        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        });

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        });

        title= ['Record Date','Stock1','Stock2','Stock3']
    }
    var oTableInit2 = new Object(title);
    //初始化Table
    oTableInit2.Init = function () {
        $('#poolChangeHistory').bootstrapTable('destroy');
        $('#poolChangeHistory').bootstrapTable({
            data:data,         //請求后台的URL（*）
            method: 'get',                      //請求方式（*）
            toolbar: '#toolbar',                //工具按钮用哪个容器
            striped: true,                      //是否显示行间隔色
            cache: false,                       //是否使用缓存，默认为true，所以一般情况下需要設置一下这个属性（*）
            pagination: true,                   //是否显示分页（*）
            sortable: true,                     //是否启用排序
            sortOrder: "asc",                   //排序方式
            // queryParams: oTableInit2.queryParams,//传递参數（*）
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
            // height: 750,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "InOutDate",                     //每一行的唯一标识，一般为主键列
            // showToggle:true,                    //是否显示详细视图和列表视图的切换按钮
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [ {
                field: 'DateRecord',
                title: title[0],
                align: 'center',
                sortable : true
            }, {
                field: 'poolNum1',
                title: title[1],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle :function (value, row, index) {
                    if(value >=0){
                        return {
                            css:{"color":"#28a200","font-size":"18px"}
                        }
                    }else if(value < 0){
                        return {
                            css:{"color":"#7500b3","font-size":"18px"}
                        }
                    }
                },
            }, {
                field: 'poolNum2',
                title: title[2],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle :function (value, row, index) {
                    if(value >=0){
                        return {
                            css:{"color":"#28a200","font-size":"18px"}
                        }
                    }else if(value < 0){
                        return {
                            css:{"color":"#7500b3","font-size":"18px"}
                        }
                    }
                },
            }, {
                field: 'poolNum3',
                title: title[3],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle :function (value, row, index) {
                    if(value >=0){
                        return {
                            css:{"color":"#28a200","font-size":"18px"}
                        }
                    }else if(value < 0){
                        return {
                            css:{"color":"#7500b3","font-size":"18px"}
                        }
                    }
                },
            }]
        });
    };

    return oTableInit2;
};

//库存變化记录
var TableInit3 = function (data,language) {
    var title=[];
    if (language == 0){
        $(".EN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        })

        $(".CN").each(function () {
            $(this).removeClass("language-dis")
        })

        title= ['日期','當日稅收', '當日輸贏','當日吃分','當日吐分','當月總輸贏','吞吐率']
    }else if(language == 1){
        $(".EN").each(function () {
            $(this).removeClass("language-dis")
        });

        $(".CN").each(function () {
            $(this).removeClass("language-dis").addClass("language-dis")
        });

        title= ['Date','Today Tax', 'Today Win/Loss','Today Eating Score','Today Spitting Score','Total Win/Lose Month','Throughput']
    }
    var oTableInit3 = new Object(title);
    //初始化Table
    oTableInit3.Init = function () {
        $('#ThroughputHistoryModal').bootstrapTable('destroy');
        $('#ThroughputHistoryModal').bootstrapTable({
            data:data,         //請求后台的URL（*）
            method: 'get',                      //請求方式（*）
            toolbar: '#toolbar',                //工具按钮用哪个容器
            striped: true,                      //是否显示行间隔色
            cache: false,                       //是否使用缓存，默认为true，所以一般情况下需要設置一下这个属性（*）
            pagination: true,                   //是否显示分页（*）
            sortable: true,                     //是否启用排序
            sortOrder: "asc",                   //排序方式
            // queryParams: oTableInit3.queryParams,//传递参數（*）
            sidePagination: "client",           //分页方式：client客户端分页，server服务端分页（*）
            pageNumber:1,                       //初始化加载第一页，默认第一页
            pageSize: 10,                       //每页的记录行數（*）
            pageList: [10, 25, 50, 100, 1000],        //可供選擇的每页的行數（*）
            search: true,                       //是否显示表格搜索，此搜索是客户端搜索，不会进服务端，所以，个人感觉意义不大
            showColumns: false,                  //是否显示所有的列
            showRefresh: false,                  //是否显示刷新按钮
            minimumCountColumns: 2,             //最少允许的列數
            clickToSelect: true,                //是否启用点击选中行
            // height: 750,                        //行高，如果没有設置height属性，表格自动根據记录条數觉得表格高度
            uniqueId: "InOutDate",                     //每一行的唯一标识，一般为主键列
            cardView: false,                    //是否显示详细视图
            detailView: false,                   //是否显示父子表
            columns: [ {
                field: 'reportdate',
                title: title[0],
                align: 'center',
                sortable : true
            }, {
                field: 'TodayTax',
                title: title[1],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle :function (value, row, index) {
                    if(value >=0){
                        return {
                            css:{"color":"#28a200","font-size":"18px"}
                        }
                    }else if(value < 0){
                        return {
                            css:{"color":"#7500b3","font-size":"18px"}
                        }
                    }
                },
            },{
                field: 'TodayWinLose',
                title: title[2],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle :function (value, row, index) {
                    if(value >=0){
                        return {
                            css:{"color":"#28a200","font-size":"18px"}
                        }
                    }else if(value < 0){
                        return {
                            css:{"color":"#7500b3","font-size":"18px"}
                        }
                    }
                },
            },{
                field: 'RoomChi',
                title: title[3],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle :function (value, row, index) {
                    if(value >=0){
                        return {
                            css:{"color":"#28a200","font-size":"18px"}
                        }
                    }else if(value < 0){
                        return {
                            css:{"color":"#7500b3","font-size":"18px"}
                        }
                    }
                },
            },{
                field: 'RoomTu',
                title: title[4],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle :function (value, row, index) {
                    if(value >=0){
                        return {
                            css:{"color":"#28a200","font-size":"18px"}
                        }
                    }else if(value < 0){
                        return {
                            css:{"color":"#7500b3","font-size":"18px"}
                        }
                    }
                },
            },{
                field: 'TotalWinLose',
                title: title[5],
                align: 'center',
                sortable : true,
                formatter:function (value,row,index) {
                    return (Number(value)/Number(exRate)).toFixed(decimal);
                },
                cellStyle :function (value, row, index) {
                    if(value >=0){
                        return {
                            css:{"color":"#28a200","font-size":"18px"}
                        }
                    }else if(value < 0){
                        return {
                            css:{"color":"#7500b3","font-size":"18px"}
                        }
                    }
                },
            },{
                field: 'Throughput',
                title: title[6],
                align: 'center',
                formatter: function (value, row, index) {
                    return changeNumDate(value)
                }
            }]
        });
        $('#correlationAccount').bootstrapTable('hideColumn', 'Id');
    };

    return oTableInit3;
};