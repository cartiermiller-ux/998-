<%@ page contentType="text/html;charset=UTF-8" %>
<%@ page import="org.apache.shiro.web.filter.authc.FormAuthenticationFilter"%>
<%@ include file="/WEB-INF/views/include/taglib.jsp"%>
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">

<html xmlns="http://www.w3.org/1999/xhtml">
<head>
	<meta charset="UTF-8">
	<meta http-equiv="X-UA-Compatible" content="IE=edge,chrome=1">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<meta http-equiv="pragma" content="no-cache">
	<meta http-equiv="cache-control" content="no-cache">
	<meta http-equiv="expires" content="0">
	<meta name="decorator" content="blank"/>
	<title>登录界面</title>

	<link rel="stylesheet" href="${ctxStatic}/project_css/login/css/default.css">
	<link rel="stylesheet" href="${ctxStatic}/project_css/login/css/styles.css">
	<link rel="stylesheet" href="${ctxStatic}/project_css/login/css/demo.css">
	<%--<link rel="stylesheet" href="${ctxStatic}/project_css/login/css/loaders.css">--%>
</head>

<body>
<div class='login' style="border-radius: 25px;">
	<div class="header" id="loginHead" >
		<img src="${ctxStatic}/images/logo.png" alt="" style="width: 40px;height: 40px">
		<span>&nbsp;&nbsp;</span>
		<span id="backmanagement" style="font-size: 25px;letter-spacing:5px;">後台管理系統</span>
	</div>
	<div class='login_title'>
		<span id="managerLogin">管理員登錄</span>
	</div>
	<form id="loginForm" class="form-signin" action="${ctx}/login" method="post">
		<div class='login_fields'>
			<div class='login_fields__user'>
				<%--<div class='icon'>--%>
					<%--<img alt="" src='${ctxStatic}/project_css/login/img/user_icon_copy.png'>--%>
				<%--</div>--%>
				<span id="userName" style="color: #473a75;font-size: 17px;">用戶名:</span>
				<input id="username" name="username"  maxlength="16" type='text' autocomplete="off" value="${username}" style="background: #f1eef9;height: 10px;"/>
				<%--<div class='validation'>--%>
					<%--<img alt="" src='${ctxStatic}/project_css/login/img/tick.png'>--%>
				<%--</div>--%>
			</div>
			<div class='login_fields__password'>
				<%--<div class='icon'>--%>
					<%--<img alt="" src='${ctxStatic}/project_css/login/img/lock_icon_copy.png'>--%>
				<%--</div>--%>
				<span id="passWord1" style="color: #473a75;font-size: 17px;">密</span> &#12288;<span id="passWord2" style="color: #473a75;font-size: 17px;">碼:</span>
				<input id="password" name="password"  maxlength="30" type='text' autocomplete="off" style="background: #f1eef9;height: 10px;">
				<%--<div class='validation'>--%>
					<%--<img alt="" src='${ctxStatic}/project_css/login/img/tick.png'>--%>
				<%--</div>--%>
			</div>
			<div class='login_fields__password'>
				<div>
					<%--<div class='icon'>--%>
						<%--<img alt="" src='${ctxStatic}/project_css/login/img/key.png'>--%>
					<%--</div>--%>
					<span id="validateCo" style="color: #473a75;font-size: 17px;">驗證碼:</span>
					<sys:validateCode name="validateCode" inputCssStyle="margin-bottom:0;"/>
				</div>
				<%--<div class='validation' style="opacity: 1; right: -5px;top: -3px;">--%>
					<%--<canvas class="J_codeimg" id="myCanvas">对不起，您的浏览器不支持canvas，请下载最新版浏览器!</canvas>--%>
				<%--</div>--%>
			</div>
			<div class='login_fields__checkbox'>
				<input type="checkbox" name="chkRememberUsername" style="margin-left: 40px;" class="checkbox" id="rmbUser">
				<label id="rememberUser" for="rmbUser">記住用戶名(公共場所請勿使用)</label>
			</div>
			<div class='login_fields__submit'>
				<select name="language" id="language" style="width: 50%;margin-left: -50px">
					<option value="0">繁體中文</option>
					<option value="1">English</option>
				</select>
				<input id="submit" type="button" value='登錄' onclick="saveUserInfo()">
				<input name="submit" type="submit" style="display: none">
			</div>
		</div>
	</form>
	<div class='success'>
	</div>
</div>
<div class='authent'>
	<div class="loader" style="height: 44px;width: 44px;margin-left: 28px;">
		<div class="loader-inner ball-clip-rotate-multiple">
			<div></div>
			<div></div>
			<div></div>
		</div>
	</div>
	<p>认证中...</p>
</div>
<div class="OverWindows"></div>
<script>
	message = "${message}";
</script>
<link rel="stylesheet" href="${ctxStatic}/project_css/login/layui/css/layui.css">

<script type="text/javascript" src="${ctxStatic}/jquery/jquery-1.9.1.min.js"></script>
<script type="text/javascript" src="${ctxStatic}/jquery/jquery.cookie.js"></script>
<script type="text/javascript" src="${ctxStatic}/project_css/login/js/jquery-ui.min.js"></script>
<script type="text/javascript" src="${ctxStatic}/project_css/login/js/stopExecutionOnTimeout.js?t=1"></script>
<script type="text/javascript" src="${ctxStatic}/project_css/login/layui/layui.js"></script>
<%--<script type="text/javascript" src="${ctxStatic}/project_css/login/js/Particleground.js"></script>--%>
<script type="text/javascript" src="${ctxStatic}/project_css/login/js/Treatment.js"></script>
<script type="text/javascript" src="${ctxStatic}/project_css/login/js/jquery.mockjax.js"></script>
<script type="text/javascript" src="${ctxStatic}/jquery-validation/1.11.1/jquery.validate.js"></script>

<script type="text/javascript">
    // 如果在框架或在对话框中，则弹出提示并跳转到首页
    if(self.frameElement && self.frameElement.tagName == "IFRAME" || $('#left').length > 0 || $('.jbox').length > 0){
        alert('未登录或登录超时。请重新登录，谢谢！');
        top.location = "${ctx}";
    }

    function showCheck(a) {
        var c = document.getElementById("myCanvas");
        var ctx = c.getContext("2d");
        ctx.clearRect(0, 0, 1000, 1000);
        ctx.font = "80px 'Hiragino Sans GB'";
        ctx.fillStyle = "#E8DFE8";
        ctx.fillText(a, 0, 100);
    }
    $(document).keypress(function (e) {
        // 回车键事件
        if (e.which == 13) {
            $('input[type="button"]').click();
        }
    });

    $('input[name="password"]').focus(function () {
        $(this).attr('type', 'password');
    });
    $('input[type="text"]').focus(function () {
        $(this).prev().animate({ 'opacity': '1' }, 200);
    });
    $('input[type="text"],input[type="password"]').blur(function () {
        $(this).prev().animate({ 'opacity': '1' }, 200);
    });
    $('input[name="username"],input[name="password"]').keyup(function () {
        var Len = $(this).val().length;
        if (!$(this).val() == '' && Len >= 5) {
            $(this).next().animate({
                'opacity': '1',
                'right': '30'
            }, 200);
        } else {
            $(this).next().animate({
                'opacity': '0',
                'right': '20'
            }, 200);
        }
    });
    var open = 0;
    layui.use('layer', function () {
        if(message != ""){
            ErroAlert('${message}');
		}
        //非空验证
        $('#submit').unbind().click(function () {
            var username = $('input[name="username"]').val();
            var password = $('input[name="password"]').val();
            var validation = $('input[name="validation"]').val();
            if (username == '') {
                ErroAlert('请输入您的账号');
            } else if (password == '') {
                ErroAlert('请输入密码');
            } else if (validation == '') {
                ErroAlert('输入验证码');
            } else {
				$('input[name="submit"]').click();
            }
        })
    })

    $(document).ready(function() {
        if ($.cookie("rmbUser") == "true") {
            $("#rmbUser").prop("checked", true);
            $("#username").val($.cookie("userName"));
            $("#password").val($.cookie("passWord"));
            $("#password").focus();
            $("#validateCode").focus();
        }
    });


    function saveUserInfo() {
        if ($("#rmbUser").prop("checked") == true) {
            var userName = $("#username").val();
            var passWord = $("#password").val();
            $.cookie("rmbUser", "true", { expires: 7 }); // 存储一个带7天期限的 cookie
            $.cookie("userName", userName, { expires: 7 }); // 存储一个带7天期限的 cookie
            $.cookie("passWord", passWord, { expires: 7 }); // 存储一个带7天期限的 cookie
        }
        else {
            $.cookie("rmbUser", "false", { expires: -1 });        // 删除 cookie
            $.cookie("userName", '', { expires: -1 });
            $.cookie("passWord", '', { expires: -1 });
        }
    }
    $("#language").change(function () {
        //0繁體中文,1英語
        if($("#language option:selected").val() == 0){
			$("#backmanagement").html("後台管理系統")
            $("#managerLogin").html("管理員登錄")
            $("#userName").html("用戶名:")
            $("#passWord1").html("密")
            $("#passWord2").html("碼:")
            $("#validateCo").html("驗證碼:")
            $("#rememberUser").html("記住用戶名(公共場所請勿使用)")
            $("#submit").val("登錄");
			$("#password").attr("style","background: #f1eef9;height: 10px;");
		}else if($("#language option:selected").val() == 1){
            $("#backmanagement").html("Background System")
            $("#managerLogin").html("Manager Login")
            $("#userName").html("User Name:")
            $("#passWord1").html("PassWord:")
            $("#passWord2").html("")
            $("#validateCo").html("Verification:")
            $("#rememberUser").html("Remember Me")
            $("#submit").val("Login")
            $("#password").attr("style","background: #f1eef9;height: 10px;margin-left:-12px");
		}
    })
</script>
</body>
</html>
