--黑名单检查
local argvTable = cjson.decode (ARGV[1])


local uid 	= argvTable.UserID
local Ip		= argvTable.Ip
local MachineId   	= argvTable.MachineId
local Accounts = argvTable.Accounts


--自动黑名单
local queryRet = redis.call("HGETALL","AutoCtrBlack:ID")
if queryRet ~= nil then
    local InData = nil
    local isAdd = false
    --检查黑名单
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
            redis.call("HMSET","UserCtr:id"..argvTable.UserID,"CtrScore",InData.CtrScore,"CtrPro",InData.CtrPro,"CtrScoreFirst",InData.CtrScore,"NewScore",0,"NewScoreFirst",0,"NewPro",0,"EnterTimer",argvTable.Time)
        end
        return 1
    end
end

return 0
