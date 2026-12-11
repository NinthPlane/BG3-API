### Full Definitions

`khonsu function HasFleshToSToneCheck()`

```lua
function HasFleshToSToneCheck()
    result = HasStatus('FLESH_TO_STONE_1',context.Target) | HasStatus('FLESH_TO_STONE_2',context.Target) | HasStatus('FLESH_TO_STONE_3',context.Target) 
    return ConditionResult(result.Result, {ConditionError("CE_Status_FLESH_TO_STONE_1_True")}, {ConditionError("CE_Status_FLESH_TO_STONE_1_True")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
