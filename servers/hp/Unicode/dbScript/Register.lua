
local argvTable = cjson.decode (ARGV[1])

local WFaceID		= argvTable.WFaceID    
local CbGender   	= argvTable.CbGender   
local SzAccounts 	= argvTable.SzAccounts 
local SzNickName 	= argvTable.SzNickName 
local SzLogonPass  	= argvTable.SzLogonPass  
local SzInsurePass 	= argvTable.SzInsurePass 
local DwClientAddr  = argvTable.DwClientAddr 
local SzMachineID   = argvTable.SzMachineID  
local SzMobilePhone = argvTable.SzMobilePhone


redis.call("HSET","hahaha",WFaceID,1)
redis.call("HSET","hahaha",CbGender,1)
redis.call("HSET","hahaha",SzAccounts,1)
redis.call("HSET","hahaha",SzNickName,1)
redis.call("HSET","hahaha",SzLogonPass,1)
redis.call("HSET","hahaha",SzInsurePass,1)
redis.call("HSET","hahaha",DwClientAddr,1)
redis.call("HSET","hahaha",SzMachineID,1)
redis.call("HSET","hahaha",SzMobilePhone,1)


local retTable = {a=11,b=22}
return cjson.encode (retTable)