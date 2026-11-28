local recvTable = cjson.decode (ARGV[1])
local Accounts = recvTable["Accounts"]
local retTable = {ResultCode=0,DescribeString=""}  -- 输出信息

local userBaseJson = redis.call ('hget','user.base',Accounts)
if userBaseJson==false then
    retTable.ResultCode=1
    retTable.DescribeString="账号不存在!"
    return cjson.encode(retTable)
end
local userBase = cjson.decode(userBaseJson)
local AcId=userBase["AcId"]
local playerJson=redis.call('HGET','player',AcId)
if playerJson==false then
    retTable.ResultCode=1
    retTable.DescribeString="数据库错误，请稍后再试!"
    return cjson.encode(retTable)
end
local player=cjson.decode(playerJson)
local PhoneNO=player["PhoneNO"]
if (PhoneNO ==false or PhoneNO == "") then
    retTable.ResultCode=1
    retTable.DescribeString="号码为空!"
    return cjson.encode(retTable)
end

retTable.ResultCode=0
retTable.DescribeString=PhoneNO
return cjson.encode(retTable)

