
local argvTable = cjson.decode (ARGV[1])

local Ip		= argvTable.Ip
local MachineId   	= argvTable.MachineId
local Phone 	= argvTable.Phone
local Accounts = argvTable.Accounts
local ret1 = false
if Ip ~= "" then
    ret1 = redis.call("HGET","RegisterAbout:Ip",Ip)
    redis.call("HINCRBY","RegisterAbout:Ip",Ip,1)
end

local ret2 = redis.call("HGET","RegisterAbout:Machine",MachineId)
redis.call("HINCRBY","RegisterAbout:Machine",MachineId,1)

local ret3 = false
if Phone ~= "" then
    ret3 = redis.call("HGET","RegisterAbout:Phone",Phone)
    redis.call("HINCRBY","RegisterAbout:Phone",Phone,1)
end

--设置新玩家
local ret = 0
if ret1 == false and ret2 == false and ret3 == false then
    redis.call("HSET","UserInfo:New",argvTable.UserID,argvTable.Time)
    math.randomseed(argvTable.UserID)
    --新玩家作弊率
    local nPro = (math.random(1,2))*100
    --新玩家送分
    local nRandScore = (math.random(4,10))*10000
    redis.call("HMSET","UserCtr:id"..argvTable.UserID,"NewScore",nRandScore,"NewScoreFirst",nRandScore,"NewPro",nPro,"EnterTime",argvTable.Time)
    --新玩家送分记录
    redis.call("HINCRBY","UserCtrAddRecord:"..argvTable.Date,"Score",nRandScore)
    redis.call("HINCRBY","UserCtrAddRecord:"..argvTable.Date,"Count",1)
    ret = 1
end

--自动黑名单
local queryRet = redis.call("HGETALL","AutoCtrBlack:ID")

local InData = nil
local isAdd = false
for k,v in pairs(queryRet) do
    local rule = cjson.decode(v)
    if type(rule) == "table" then
        if rule.Type == 0 then --账号
            if Accounts ~= "" then
                local i,j = string.find(Accounts,rule.Value)
                if i ~= nil and j ~= nil then
                    isAdd = true
                    InData = rule
                end
            end
        elseif rule.Type == 1 then --ip
            if Ip ~= "" and Ip == rule.Value then
                isAdd = true
                InData = rule
            end
        elseif rule.Type == 2 then --机器码
            if MachineId ~= "" and MachineId == rule.Value then
                isAdd = true
                InData = rule
            end
        end

    end
end

if isAdd == true and InData ~= nil then
    if redis.call("HGET","AutoCtrBlack:Record:"..InData.Id,argvTable.UserID) == false then
        redis.call("HSET","AutoCtrBlack:Record:"..InData.Id,argvTable.UserID,InData.CtrScore)
        redis.call("HMSET","UserCtr:id"..argvTable.UserID,"CtrScore",InData.CtrScore,"CtrPro",InData.CtrPro,"CtrScoreFirst",InData.CtrScore,"NewScore",0,"NewScoreFirst",0,"NewPro",0,"EnterTime",argvTable.Time)
    end
else 
    --redis.call("HMSET","UserCtr:id"..argvTable.UserID,"CtrScore",0,"CtrPro",0,"CtrScoreFirst",0,"NewScore",0,"NewScoreFirst",0,"NewPro",0,"EnterTimer",argvTable.Time)
end

return 1
