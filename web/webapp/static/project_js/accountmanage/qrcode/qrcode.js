
var languageNow = 0;
$(".EN").each(function () {
    $(this).removeClass("language-dis").addClass("language-dis")
})

$(".CN").each(function () {
    $(this).removeClass("language-dis").addClass("language-dis")
})
$.ajax({
    type: "post",
    url: ctx+ "/qrCode/QRCode/language",
    dataType: "json",
    success: function(data){
        languageNow = data.language;
        if (languageNow == 0){
            $(".EN").each(function () {
                $(this).removeClass("language-dis").addClass("language-dis")
            })

            $(".CN").each(function () {
                $(this).removeClass("language-dis")
            })
            $("#create").html("生成");
            $("#download").html("下载");
            $("#copyurl").html("複製");
            $("#value").attr("placeholder","渠道ID");
        }else if(languageNow == 1){
            $(".EN").each(function () {
                $(this).removeClass("language-dis");
            })

            $(".CN").each(function () {
                $(this).removeClass("language-dis").addClass("language-dis")
            })
            $("#create").html("Create");
            $("#download").html("Download");
            $("#copyurl").html("Copy");
            $("#value").attr("placeholder","Agent ID");
        }
    }
});


window.onload = function (){
    var no = "";
    var url = "";
    $.ajax({
        type: "post",
        url: ctx+ "/qrCode/QRCode/urlParam",
        dataType: "json",
        success: function(data){
            console.log(data);
            no = data.no;
            url = data.url;
            $("#channelurl").val(url + "?channel="+ no);
            $("#QR_Code").qrcode({
                render: "canvas", //也可以替换为table
                foreground: "#dc4a38",
                background: "#FFF",
                text: utf16to8(url + "?channel="+ no)
            });
        }
    });
}

function downloadClick() {
    var canvasImg = document.getElementsByTagName('canvas')[0];
    var img =convertCanvasToImage(canvasImg);
    $('#QR_Code').empty();
    $('#QR_Code').append(img);
    downLoadCode();
}

function createClick() {
    $("#QR_Code").html("");
    var url = "";
    var no = $("#value").val().trim();
    if (no == ""){
        clickautohide(1);
        return;
    }
    $.ajax({
        type: "post",
        url: ctx+ "/qrCode/QRCode/urlParam",
        dataType: "json",
        success: function(data){
            console.log(data);
            url = data.url;
            $("#channelurl").val(url + "?channel="+ no);
            $("#QR_Code").qrcode({
                render: "canvas", //也可以替换为table
                foreground: "#dc4a38",
                background: "#FFF",
                text: utf16to8(url + "?channel="+ no)
            });
        }
    });
}

// 将utf-16 转换成 utf-8【默认字符编码是utf-16】
function utf16to8(str) {
    var out, i, len, c;
    out = "";
    len = str.length;
    for (i = 0; i < len; i++) {
        c = str.charCodeAt(i);
        if ((c >= 0x0001) && (c <= 0x007F)) {
            out += str.charAt(i);
        } else if (c > 0x07FF) {
            out += String.fromCharCode(0xE0 | ((c >> 12) & 0x0F));
            out += String.fromCharCode(0x80 | ((c >> 6) & 0x3F));
            out += String.fromCharCode(0x80 | ((c >> 0) & 0x3F));
        } else {
            out += String.fromCharCode(0xC0 | ((c >> 6) & 0x1F));
            out += String.fromCharCode(0x80 | ((c >> 0) & 0x3F));
        }
    }
    return out;
}

//从canvas中提取图片image
function convertCanvasToImage(canvas) {
    //新Image对象，可以理解为DOM
    var image = new Image();
    // canvas.toDataURL 返回的是一串Base64编码的URL，当然,浏览器自己肯定支持
    // 指定格式PNG
    image.src = canvas.toDataURL("image/png");
    return image;
};


// 下载二维码
function downLoadCode(){
    var img = $('#QR_Code').children('img').attr("src");
    var alink = document.createElement("a");
    alink.href = img;
    alink.download = "qrCode.png";
    alink.click();
}

function copyToClipboard() {
    var Url2 = document.getElementById("channelurl");
    Url2.select(); // 选择对象
    document.execCommand("Copy"); // 执行浏览器复制命令
}

var title = [];
if (languageNow == 0){
    title = ["請輸入渠道ID!"];
} else {
    title = ["No Agent ID!"];
}

//提示消息
function clickautohide(i){
    var tip = "";
    switch(i){
        case 1:
            tip = title[0];
            break;
    }
    ZENG.msgbox.show(tip, i, 3000);
}

