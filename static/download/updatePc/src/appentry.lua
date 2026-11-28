display.ScreenSize = cc.Director:getInstance():getVisibleSize()
display.winScale = cc.p(display.ScreenSize.width/CC_DESIGN_RESOLUTION.width, display.ScreenSize.height/CC_DESIGN_RESOLUTION.height)
display.winScale.max = math.max(display.winScale.x, display.winScale.y)
display.winScale.min = math.min(display.winScale.x, display.winScale.y)

local targetPlatform = cc.Application:getInstance():getTargetPlatform()

APP_ENTER_BACKGROUND_EVENT = "APP_ENTER_BACKGROUND_EVENT"
APP_ENTER_FOREGROUND_EVENT = "APP_ENTER_FOREGROUND_EVENT"

local backgroundState = 0
local backgroundTime = 0

--输出日志，可上传
function printToBuglyLog(fmt, ...)
    local targetPlatform = cc.Application:getInstance():getTargetPlatform()
    printToLog(fmt, ...)
    fmt = fmt or "nil"

    if buglyLog and fmt and (type(fmt) == "string" or type(fmt) == "number") then
        local temp = { ... }
        local arg = temp
        if arg then
            for i=1,#arg do
                fmt = fmt .. "  " .. tostring(arg[i]) .. "  "
            end
        end
        fmt = os.date("%Y.%m.%d,%H:%M:%S:",os.time())..fmt
        if targetPlatform == cc.PLATFORM_OS_IPHONE and targetPlatform == cc.PLATFORM_OS_IPAD then
            if #fmt>1024 then--长度不能太大
                buglyLog(115156,"buglyLog",string.sub(fmt,1,1000))
            else
                buglyLog(115156,"buglyLog",fmt)
            end
        elseif targetPlatform == cc.PLATFORM_OS_ANDROID then
            if #fmt>1024 then--长度不能太大
                buglyLog(115155,"buglyLog",string.sub(fmt,1,1000))
            else
                buglyLog(115155,"buglyLog",fmt)
            end
        end
    end
end

local function onEnterBackground()
    backgroundTime = os.time()
	printToLog(" onEnterBackground ~~~~~~~~~~~~~~~~~~~ backgroundTime = " .. backgroundTime)

	if cc.PLATFORM_OS_WINDOWS == targetPlatform then
		return
	end

	if (cc.PLATFORM_OS_IPHONE == targetPlatform) or (cc.PLATFORM_OS_IPAD == targetPlatform) or (cc.PLATFORM_OS_MAC == targetPlatform) then
		audio.stopAllSounds()
	end

	EventManager.sendEvent(EVT.ENTERBACKGROUND)
	
	--end
	-- PushManager:scheduleNotifications()
	--cc.Director:getInstance():pause()
	-- EventManager.sendEvent(EVT.ENTERBACKGROUND)
	-- backgroundTime = os.time()
	--collectgarbage("stop")	
end

local function onEnterForeground()
	printToLog(" onEnterForeground ~~~~~~~~~~~~~~~~~~~ ",backgroundTime)	
    local changeTime = 0
    local curTime = os.time()
    local changeTime = curTime - backgroundTime
	if backgroundTime > 0 and changeTime>0 then
        print("noticeEvent-enterforeground",changeTime)
        EventManager.sendEvent(EVT.ENTERFOREGROUND,curTime)
	end
    if cc.PLATFORM_OS_WINDOWS == targetPlatform then
		return
	end	

    if SetingMgr then
        SetingMgr.init()
    end
	backgroundTime = 0
end

local function startGame()    
    --清理缓存
    local tbPt = cc.FileUtils:getInstance():getSearchPaths()
    cc.FileUtils:getInstance():purgeCachedEntries()
    cc.FileUtils:getInstance():setSearchPaths(tbPt)
    local tbPt2 = cc.FileUtils:getInstance():getSearchPaths()
    dump(tbPt2,"打印搜索路径")
    
    --针对更新了非main的其他配置文件，需要到这里处理
    local bMustCloseAndReStart = false
    if not staticData.respData then
        bMustCloseAndReStart = true
    elseif staticData.respData["mustRestart"] == "true" then--关闭重启
        bMustCloseAndReStart = true
    end
    local curScene = cc.Director:getInstance():getRunningScene()
    if bMustCloseAndReStart==true then        
        if curScene.mBoxPanel then
            print("box-tips-restart")
            curScene.mBoxPanel:setVisible(true)
            curScene.mCloseState = 1
		    curScene.mBoxText:setString("发现有新版本更新，需要重新启动应用程序")
        end
    else
        require "app.init"

        GlobalValue.cbLoginByHP = 0--通过高防登录
        local cbReStartHpTimes = 0
        local cbUserHp = staticData.respData["useHp"]
        
        if targetPlatform==cc.PLATFORM_OS_WINDOWS then
            staticData.msgPath = staticData.respData["MsgPathPc"]
        end	
        
        local function callBackStartGame()
	        printToLog("startGame~~~~~~~~~~~~~~~~~~~~~~~~")
            local eventDispatcher = cc.Director:getInstance():getEventDispatcher()
	        local customListenerBg = cc.EventListenerCustom:create("APP_ENTER_BACKGROUND_EVENT",onEnterBackground)
	        eventDispatcher:addEventListenerWithFixedPriority(customListenerBg,1)
	        local customListenerFg = cc.EventListenerCustom:create("APP_ENTER_FOREGROUND_EVENT",onEnterForeground)
	        eventDispatcher:addEventListenerWithFixedPriority(customListenerFg,1)
	        game.init()
	        game.start()
        end
        local function reStartHightProtect()
            if Devinfo.isHasHpSdk and cbUserHp and cbUserHp==1 then--获取启动高防            
	            local hpKey = nil
                if cc.PLATFORM_OS_WINDOWS == targetPlatform then -- pc
                    hpKey = require("hp.hpPc").key
                elseif (cc.PLATFORM_OS_IPHONE == targetPlatform) or (cc.PLATFORM_OS_IPAD == targetPlatform) then -- ios
                    hpKey = require("hp.hpIos").key
                elseif cc.PLATFORM_OS_ANDROID == targetPlatform then --安卓
                    hpKey = require("hp.hpAndroid").key
                end
	            if hpKey then
                    local bOk,ret
                    if cc.PLATFORM_OS_WINDOWS == targetPlatform then
                        ret = Devinfo.startPcHpSdk(hpKey)--启动高防
                        if ret>=0 then--启动了高防
                            bOk = true
                        end
                    else
                        bOk,ret = MultiPlatform:startHightProtect(hpKey)--启动高防
                    end

                    cbReStartHpTimes = cbReStartHpTimes+1
                    if bOk == true then                    
                        if ret==150 then
                            GlobalValue.cbLoginByHP = 1
	    		            printToLog("正常启动高防sdk")
                            callBackStartGame()
                        elseif ret==0 or ret==1000 then--节点不通。权限没有。本机没网络
                            printToLog("启动高防sdk返回值"..ret)   
                            if cbReStartHpTimes>5 then
                                curScene.mBoxPanel:setVisible(true)
                                curScene.mCloseState = 1
		                        curScene.mBoxText:setString("多次获取网络失败，请检查网络后再试")
                            else
                                GlobalFun.performWithDelayGlobal(reStartHightProtect, 2)
                            end                            
                        elseif ret==170 then--密钥错误，实例到期
                            curScene.mBoxPanel:setVisible(true)
                            curScene.mCloseState = 1
		                    curScene.mBoxText:setString("配置信息过期，请联系官方客服")
                        else
                            GlobalValue.cbLoginByHP = 0
                            curScene.mBoxPanel:setVisible(true)
                            curScene.mCloseState = 1
		                    curScene.mBoxText:setString("启动库失败, 错误码:"..ret)
                        end
                    else--调用sdk失败
                        curScene.mBoxPanel:setVisible(true)
                        curScene.mCloseState = 1
		                curScene.mBoxText:setString("启动库文件失败，请重启或者下载最新包")
                    end
	            else
                    curScene.mBoxPanel:setVisible(true)
                    curScene.mCloseState = 1
		            curScene.mBoxText:setString("hightProtect文件失败，请下载最新包")
	            end
            else
                callBackStartGame()--
	        end  
        end
		GlobalFun.performWithDelayGlobal(reStartHightProtect, 0.1)
    end
end

startGame()