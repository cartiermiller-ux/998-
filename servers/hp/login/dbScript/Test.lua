
local argvTable = cjson.decode (ARGV[1])
print("xx")
local ar = argvTable["Arg2"]
local v = argvTable["Arg3"]
redis.call("HSET","hahaha",ar,v)

local retTable = {a=11,b=22}
return cjson.encode (retTable)