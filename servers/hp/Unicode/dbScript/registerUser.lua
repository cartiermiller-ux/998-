-- Created by IntelliJ IDEA.
-- User: Administrator
-- Date: 2017/7/22
-- Time: 11:34
-- To change this template use File | Settings | File Templates.
--
--[[
local userName = ARGV[1]
local pwd = ARGV[2]
local phoneNo = ARGV[3]
local nickName = ARGV[4]
local inviteByAcId = ARGV[5]
local data = ARGV[6]
]]--
local function add_user_acId (acId,plateType, userName)
    local t = redis.call ('hget','user.acId',acId)
    local tmp = {}
    tmp.Plate = plateType
    tmp.Name = userName

    local curTable = {}
    if t == false then
        curTable[1] = tmp
    else
        curTable = cjson.decode (t)
        curTable[#curTable] = tmp
    end
    redis.call ('hset','user.acId',acId, cjson.encode (curTable))
end

local function add_user_base (userName,acId, pwd)
    local tmp = {}
    tmp.AcId = acId
    tmp.Pwd = pwd

    redis.call ('hset','user.base',userName, cjson.encode (tmp))
end


local data = ARGV[1]

local curTable = cjson.decode (data)
local userName = curTable["UserName"]
local phoneNo = curTable["PhoneNo"]
local nickName = curTable["NickName"]
local Code = curTable["Code"]
local retTable = {Msg = "",AcId = -1}
if redis.call ('hget','user.base',userName) ~= false then
    retTable.Msg = "账户重复"
    return cjson.encode (retTable)
end

if redis.call ('SISMEMBER','user.phoneNo',phoneNo) ~= 0 then
    retTable.Msg = "电话号码重复"
    return cjson.encode (retTable)
end

if redis.call ('SISMEMBER','user.nickName',nickName) ~= 0 then
    retTable.Msg = "昵称重复"
    return cjson.encode (retTable)
end

--[[
local ret=redis.call('HGet','sms.base',phoneNo)
if redis.call('HGet','sms.base',phoneNo) ==false then
    retTable.Msg="验证码错误或者过期！"
    return cjson.encode (retTable)
end
local smsLog=cjson.decode(ret)
redis.replicate_commands()
local curTime=redis.call('TIME')
if(curTime[1]-smsLog["CollectDate"]>180 or smsLog["Code"]~=Code) then
    retTable.Msg="验证码错误或者过期！"
    return cjson.encode (retTable)
end
]]--
redis.call ('incr','acId')
local ret = redis.call ('get','acId')
curTable["AcId"] = tonumber (ret)
--redis.call ('hset','user.base',userName,cjson.encode (curTable))
add_user_base(userName,tonumber (ret), curTable["Pwd"])

redis.call ('sadd','user.phoneNo',phoneNo)
redis.call ('sadd','user.nickName',nickName)

add_user_acId (ret,0,userName)


local playerTable = {}
playerTable.GameID = tonumber(ret)
playerTable.PhoneNO = phoneNo
playerTable.NickName = nickName
--playerTable.Flags1 = 16
playerTable.PlayerType = 1

redis.call ('hset','player',ret, cjson.encode (playerTable))

retTable.AcId = tonumber (ret)

return cjson.encode (retTable)