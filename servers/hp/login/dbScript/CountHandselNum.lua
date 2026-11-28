--统计彩金池
local argvTable = cjson.decode (ARGV[1])

local serverId = argvTable.ServerId
local sortId = argvTable.SortId

local countTable = {
	2040, --水果拼盘
	219,	--连环夺宝
	3010	--发财熊猫
	}
local count = 0
for k, v in ipairs(countTable) do
	for i = 1, 4 do
		local query = redis.call("HGET","ServerInfo:"..v.."_"..i, "handsel")
		if query == false 
		then
			--count = 0
		else
			count = count + query
		end	
	end
end

--local ar = argvTable["Arg2"]
--local v = argvTable["Arg3"]
--local retTable = redis.call("HGET","ServerInfo:2090_7", "handsel")

return count

--local retTable = query
--return cjson.encode (bt)
--return cjson.encode (retTable)
--return 1