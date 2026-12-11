### Full Definitions

`khonsu function ResilientSphereCheck()`

```lua
function ResilientSphereCheck()
    local res1 = HasStatus('RESILIENT_SPHERE',context.Source)
    if res1.Result then
        return ConditionResult(Self().Result, {ConditionError("ResilientSphere")})
    end

    local res2 = HasStatus('RESILIENT_SPHERE')
    if res2.Result then
        return ConditionResult(Self().Result, {ConditionError("ResilientSphere")})
    end

    return ConditionResult(true)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
