### Full Definitions

`khonsu function BlinkCheck()`

```lua
function BlinkCheck()
    local res2 = HasStatus('GASEOUSFORM_BLINK')
    if res2.Result then
        return ConditionResult(Self().Result, {ConditionError("Blink")})
    end

    return ConditionResult(true)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
