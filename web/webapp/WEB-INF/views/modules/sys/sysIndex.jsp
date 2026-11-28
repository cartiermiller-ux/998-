<%@ page contentType="text/html;charset=UTF-8" %>
<%@ include file="/WEB-INF/views/include/taglib.jsp"%>
<html>
<head>
	<title>后台系统</title>
	<meta name="decorator" content="blank"/><c:set var="tabmode" value="${empty cookie.tabmode.value ? '0' : cookie.tabmode.value}"/>
	<link rel="stylesheet" href="${ctxStatic}/font-awesome-4.7.0/css/font-awesome.min.css">
	<c:if test="${tabmode eq '1'}"><link rel="Stylesheet" href="${ctxStatic}/jerichotab/css/jquery.jerichotab.css" />
		<script type="text/javascript" src="${ctxStatic}/jerichotab/js/jquery.jerichotab.js"></script></c:if>
	<style type="text/css">
		#main {padding:0;margin:0;} #main .container-fluid{padding:0 4px 0 0;}
		#header {margin:0 0 0px;position:static;} #header li {font-size:14px;_font-size:12px;}
		#header .brand {font-family:Helvetica, Georgia, Arial, sans-serif, 黑体;font-size:20px;padding-left:44px;}
		#footer {margin:8px 0 0 0;padding:3px 0 0 0;font-size:11px;text-align:center;border-top:2px solid #0663A2;}
		#footer, #footer a {color:#999;}   #left .collapse{position:static;}
		#left{overflow-x:hidden;overflow-y:auto;
			background: rgb(115, 90, 170); /* Safari 5.1 - 6.0 */
		}
		#userControl>li>a{/*color:#fff;*/text-shadow:none;} #userControl>li>a:hover, #user #userControl>li.open>a{background:transparent;}
	</style>
	<script type="text/javascript">
        $(document).ready(function() {
            // <c:if test="${tabmode eq '1'}"> 初始化页签

            $.fn.initJerichoTab({
                renderTo: '#right', uniqueId: 'jerichotab',
                contentCss: { 'height': $('#right').height() - tabTitleHeight },
                tabs: [], loadOnce: true, tabWidth: 110, titleHeight: tabTitleHeight
            });//</c:if>
            // 绑定菜单单击事件
            $("#menu a.menu").click(function(){
                // 一级菜单焦点
                $("#menu li.menu").removeClass("active");
                $(this).parent().addClass("active");
                $(this).parent().addClass("active");
                // 左侧区域隐藏
                if ($(this).attr("target") == "mainFrame"){
                    $("#left,#openClose").hide();
                    wSizeWidth();
                    // <c:if test="${tabmode eq '1'}"> 隐藏页签
                    $(".jericho_tab").hide();
                    $("#mainFrame").show();//</c:if>
                    return true;
                }
                // 左侧区域显示
                $("#left,#openClose").show();
                if(!$("#openClose").hasClass("close")){
                    $("#openClose").click();
                }
                // 显示二级菜单
                var menuId = "#menu-" + $(this).attr("data-id");
                if ($(menuId).length > 0){
                    $("#left .accordion").hide();
                    $(menuId).show();
                    // 初始化点击第一个二级菜单
                    if (!$(menuId + " .accordion-body:first").hasClass('in')){
                        $(menuId + " .accordion-heading:first a").click();
                        $(menuId).parent().prev().attr("css","red");
                    }
                    if (!$(menuId + " .accordion-body li:first ul:first").is(":visible")){
                        $(menuId + " .accordion-body a:first i").click();
                    }
                    // 初始化点击第一个三级菜单
                    $(menuId + " .accordion-body li:first li:first a:first i").click();
                }else{
                    // 获取二级菜单数据
                    $.get($(this).attr("data-href"), function(data){
                        if (data.indexOf("id=\"loginForm\"") != -1){
                            alert('未登录或登录超时。请重新登录，谢谢！');
                            top.location = "${ctx}";
                            return false;
                        }
                        $("#left .accordion").hide();
                        $("#left").append(data);
                        // 链接去掉虚框
                        $(menuId + " a").bind("focus",function() {
                            if(this.blur) {this.blur()};
                        });
                        // 二级标题
                        $(menuId + " .accordion-heading a").click(function(){
                            $(menuId + " .accordion-toggle i").removeClass('icon-chevron-down').addClass('icon-chevron-right');
                            // $(this).children(".accordion-toggle i").removeClass('icon-chevron-down').addClass('icon-chevron-right');
                            if(!$($(this).attr('data-href')).hasClass('in')){
                                $(this).children("i").removeClass('icon-chevron-right').addClass('icon-chevron-down');
                            }

                            // $(menuId + " .accordion-toggle i").each(function () {
                            //     console.log($($(this).parent().attr('data-href')).css("height"));
								// if ($(this).hasClass('icon-chevron-down')){
								//     if ($($(this).parent().attr('data-href')).css("height") == "0px"){
                            //             console.log($(this).parent().attr('data-href'));
                            //             $($(this).parent().attr('data-href')).css({"height":"auto"});
								// 	}
								// }
                            // });

                        });
                        // 二级内容
                        $(menuId + " .accordion-body a").click(function(){
                            $(menuId + " li").removeClass("active");
                            $(menuId + " li i").removeClass("icon-white");
                            $(this).parent().addClass("active");
                            $(this).children("i").addClass("icon-white");
                        });
                        // 展现三级
                        $(menuId + " .accordion-inner a").click(function(){
                            var href = $(this).attr("data-href");
                            if($(href).length > 0){
                                $(href).toggle().parent().toggle();
                                return false;
                            }
                            // <c:if test="${tabmode eq '1'}"> 打开显示页签
                            return addTab($(this)); // </c:if>
                        });
                        // 默认选中第一个菜单
                        $(menuId + " .accordion-body a:first i").click();
                        $(menuId + " .accordion-body li:first li:first a:first i").click();
                    });
                }
                // 大小宽度调整
                wSizeWidth();
                return false;
            });
            // 初始化点击第一个一级菜单
            $("#menu a.menu:first span").click();
            // <c:if test="${tabmode eq '1'}"> 下拉菜单以选项卡方式打开
            $("#userInfo .dropdown-menu a").mouseup(function(){
                return addTab($(this), true);
            });// </c:if>
            // 鼠标移动到边界自动弹出左侧菜单
            $("#openClose").mouseover(function(){
                if($(this).hasClass("open")){
                    $(this).click();
                }
            });

        });
        // <c:if test="${tabmode eq '1'}"> 添加一个页签
        function addTab($this, refresh){
            $(".jericho_tab").show();
            $("#mainFrame").hide();
            $.fn.jerichoTab.addTab({
                tabFirer: $this,
                title: $this.text(),
                closeable: true,
                data: {
                    dataType: 'iframe',
                    dataLink: $this.attr('href')
                }
            }).loadData(refresh);
            return false;
        }// </c:if>
	</script>
</head>
<body>
<div id="main">
	<div id="header" class="navbar navbar-fixed-top">
		<div class="navbar-inner" style="background: #2f136f;">
			<div class="brand"><div style="float: left"><img src="${ctxStatic}/images/logo.png" alt=""></div><div style="float: left;margin-top: 2px"><span id="productName" style="padding-left: 14px">${fns:getPrincipal().language == '0' ? "后台管理系統" : "Background System" }</span></div></div>
			<ul id="userControl" class="nav pull-right">
				<li id="themeSwitch" class="dropdown">
					<a class="dropdown-toggle" data-toggle="dropdown" href="#" title="主题切换"><i class="icon-th-large"></i></a>
					<ul class="dropdown-menu">
						<%--<c:forEach items="${fns:getDictList('theme')}" var="dict"><li><a href="#" onclick="location='${pageContext.request.contextPath}/theme/${dict.value}?url='+location.href">${dict.label}</a></li></c:forEach>--%>
						<li><a href="javascript:cookie('tabmode','${tabmode eq '1' ? '0' : '1'}');location=location.href">${tabmode eq '1' ? '關閉' : '開啓'}页签模式</a></li>
					</ul>
					<!--[if lte IE 6]><script type="text/javascript">$('#themeSwitch').hide();</script><![endif]-->
				</li>
				<li id="userInfo" class="dropdown">
					<a class="dropdown-toggle" data-toggle="dropdown" href="#" title="个人信息">Hi, ${fns:getUser().name}&nbsp;<span id="notifyNum" class="label label-info hide"></span></a>
					<ul class="dropdown-menu">
						<%--<li><a href="${ctx}/sys/user/info" target="mainFrame"><i class="icon-user"></i>&nbsp; 个人信息</a></li>--%>
						<li><a href="${ctx}/sys/user/modifyPwd" target="mainFrame"><i class="icon-lock"></i>&nbsp;  ${fns:getPrincipal().language == '0' ? "修改密码" : "ChangePassword" }</a></li>
						<%--<li><a href="${ctx}/oa/oaNotify/self" target="mainFrame"><i class="icon-bell"></i>&nbsp;  我的通知 <span id="notifyNum2" class="label label-info hide"></span></a></li>--%>
					</ul>
				</li>
				<li><a href="javascript:void(0)" title="我的分數" style="border:1px solid  #999999;border-radius: 10px;background-color: #675c8082"><span>${fns:getPrincipal().language == '0' ? "我的分數:" : "MyScore:" }</span><span id="myscore"></span>&nbsp;</a></li>
				<li><a href="javascript:void(0)" title="时间"><span id="times"></span></a></li>
				<li><a href="${ctx}/logout" title="退出登錄">${fns:getPrincipal().language == '0' ? "退出" : "Quit" } <i class="fa fa-sign-in fa-lg"></i></a></li>
				<li>&nbsp;</li>
			</ul>

			<div class="nav-collapse">
				<ul id="menu" class="nav" style="*white-space:nowrap;float:none;">
					<c:set var="firstMenu" value="true"/>
					<c:forEach items="${fns:getMenuList()}" var="menu" varStatus="idxStatus">
						<c:if test="${menu.parent.id eq '1'&&menu.isShow eq '1'}">
							<li class="menu ${not empty firstMenu && firstMenu ? ' active' : ''}">
								<c:if test="${empty menu.href}">
									<a class="menu" href="javascript:" data-href="${ctx}/sys/menu/tree?parentId=${menu.id}" data-id="${menu.id}"><span>${menu.name}</span></a>
								</c:if>
								<c:if test="${not empty menu.href}">
									<a class="menu" href="${fn:indexOf(menu.href, '://') eq -1 ? ctx : ''}${menu.href}" data-id="${menu.id}" target="mainFrame"><span>${menu.name}</span></a>
								</c:if>
							</li>
							<c:if test="${firstMenu}">
								<c:set var="firstMenuId" value="${menu.id}"/>
							</c:if>
							<c:set var="firstMenu" value="false"/>
						</c:if>
					</c:forEach>
				</ul>
			</div><!--/.nav-collapse -->
			<div class="brand" id="marquee">
				<marquee width=100% scrollamount=10 onmouseover="this.stop()" onmouseout="this.start()">${fns:getHTlamp()}</marquee>
			</div>
		</div>
	</div>
	<div class="container-fluid">
		<div id="content" class="row-fluid">
			<div id="left">
				<%--<iframe id="menuFrame" name="menuFrame" src="" style="overflow:visible;" scrolling="yes" frameborder="no" width="100%" height="650"></iframe> --%>
			</div>
			<div id="openClose" class="close">&nbsp;</div>
			<div id="right">
				<iframe id="mainFrame" name="mainFrame" src="" style="overflow:visible;" scrolling="yes" frameborder="no" width="100%" height="650"></iframe>
			</div>
		</div>
		<div id="footer" class="row-fluid">
			Copyright &copy; 2018-${fns:getConfig('copyrightYear')} ${fns:getConfig('productName')} - Powered By ${fns:getConfig('version')}
		</div>
	</div>
</div>
<script type="text/javascript">
    var leftWidth = 185; // 左侧窗口大小
    var tabTitleHeight = 33; // 页签的高度
    var htmlObj = $("html"), mainObj = $("#main");
    var headerObj = $("#header"), footerObj = $("#footer");
    var frameObj = $("#left, #openClose, #right, #right iframe");
    function wSize(){
        var minHeight = 500, minWidth = 980;
        var strs = getWindowSize().toString().split(",");
        htmlObj.css({"overflow-x":strs[1] < minWidth ? "auto" : "hidden", "overflow-y":strs[0] < minHeight ? "auto" : "hidden"});
        mainObj.css("width",strs[1] < minWidth ? minWidth - 10 : "auto");
        frameObj.height((strs[0] < minHeight ? minHeight : strs[0]) - headerObj.height() - footerObj.height() - (strs[1] < minWidth ? 42 : 28));
        $("#openClose").height($("#openClose").height() - 5);// <c:if test="${tabmode eq '1'}">
        $(".jericho_tab iframe").height($("#right").height() - tabTitleHeight); // </c:if>
        wSizeWidth();
    }
    function wSizeWidth(){
        if (!$("#openClose").is(":hidden")){
            var leftWidth = ($("#left").width() < 0 ? 0 : $("#left").width());
            $("#right").width($("#content").width()- leftWidth - $("#openClose").width() -5);
        }else{
            $("#right").width("100%");
        }
    }// <c:if test="${tabmode eq '1'}">
    function openCloseClickCallBack(b){
        $.fn.jerichoTab.resize();
    } // </c:if>


    function getTime()
    {
        var now=new Date(); //创建Date对象
        var year=now.getFullYear(); //获取年份
        var month=now.getMonth() + 1; //获取月份
        var date=now.getDate(); //获取日期
        var hour=now.getHours(); //获取小时
        var minu=now.getMinutes(); //获取分钟
        var sec=now.getSeconds(); //获取秒钟
		if (month < 10){
		    month = "0" + month;
		}
        if(date<10){
            date = "0" + date;
        }
        if(hour <10){
            hour = "0" + hour;
        }
        if(minu <10){
            minu = "0" + minu;
        }
        if(sec <10){
            sec = "0" + sec ;
        }
        var time=year+"-"+month+"-"+date+" "+hour+":"+minu+":"+sec; //组合系统时间
        $("#times").html(time);
    }
	setInterval("getTime()",1000);

    var exRate = 0;
    var decimal = 0;
    function getUserScore() {
        $.ajax({
            type: "post",
            url: ctx+ "/registeruser/RegisterUser/getUserScore",
            dataType: "json",
            success: function(data){
                exRate = data.exRate;
                decimal = data.decimal;
                $("#myscore").html((Number(data.UserScore)/Number(exRate)).toFixed(decimal));
            }
        });
    }
    getUserScore();
    function getHTLamp() {
        $.ajax({
            type: "post",
            url: ctx+ "/registeruser/RegisterUser/getHTLamp",
            dataType: "json",
            success: function(data){
                $("marquee").html(data.lamp);
            }
        });
    }
    setInterval("getHTLamp()",5*1000*60);
    //setInterval("getUserScore()",10*1000);
    var language = ${fns:getPrincipal().language};
    function changeCss() {
        if (language == 0){
            var width = $(window).width()*0.46;
            $("#marquee").css({"width":width+"px","margin-left":"1%","font-size":"14px","color":"#e4f11c"});
        } else if(language == 1){
            var width = $(window).width()*0.36;
            $("#marquee").css({"width":width+"px","margin-left":"1%","font-size":"14px","color":"#e4f11c"});
        }
    }
    changeCss();
</script>
<script src="${ctxStatic}/common/wsize.min.js" type="text/javascript"></script>
</body>
</html>