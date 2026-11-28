$(function () {
    $("#coin").attr("disabled",true);

    if ($("#redeemCode option:selected").val() == 0){
        $("#coin").val("100000");
    }else{
        $("#coin").val("880000");
    }


  $("#createCard").unbind().click(function () {
      //判断为正整數
      var te= /^[1-9]+[0-9]*]*$/;
      if (!te.test($("#coin").val())){
          clickautohide(1);
          return;
      }
      var te= /^[1-9]+[0-9]*]*$/;
      if (!te.test($("#num").val())){
          clickautohide(2);
          return;
      }
      var reg = /^[0-9a-zA-Z]+$/
      if(!reg.test($("#prefix").val())){
          clickautohide(3);
      }

      $.ajax({
          type: "POST",  //提交方式
          url: ctx + "/serial/serialdata/webSerialnumber/save",//路径
          data: {redeemCode: $("#redeemCode option:selected").val(),coin:$("#coin").val(),num:$("#num").val(),prefix:$("#prefix").val(),remark:$("#remark").val()},
          success: function (result) {
              clickautohide(4);
              $("#num").val("");
              $("#prefix").val("");
              $("#remark").val("");
          }
      })
  });

    $("#redeemCode").unbind().change(function () {
        if($("#redeemCode option:selected").val()==0){
            $("#coin").attr("disabled",true);
            $("#coin").val("100000");
        }else if($("#redeemCode option:selected").val()==1){
            $("#coin").val("880000");
        }
    })

    //提示消息
    function clickautohide(i){
        var tip = "";
        switch(i){
            case 1:
                tip = "輸入金額必須為正整數!";
                break;
            case 2:
                tip = "生成數量必須為正整數！";
                break;
            case 3:
                tip = "兌換碼前缀只能輸入數字或字母!";
                break;
            case 4:
                tip = "生成成功,請前往兌換碼列表查看!";
                break;
        }
        ZENG.msgbox.show(tip, i, 3000);
    }
});












