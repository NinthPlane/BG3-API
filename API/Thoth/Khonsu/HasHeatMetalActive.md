### Full Definitions

`khonsu function HasHeatMetalActive()`

```lua
function HasHeatMetalActive()
    result = HasStatus('HEAT_METAL',GetActiveWeapon(context.Target, true),context.Source) | HasStatus('HEAT_METAL',GetActiveWeapon(context.Target, false),context.Source) | HasStatus('HEAT_METAL',GetActiveArmor(context.Target),context.Source) | HasStatus('HEAT_METAL',context.Target,context.Source)
    return ConditionResult(result.Result, {ConditionError("HasNotHeatMetalActive")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
