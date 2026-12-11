### Full Definitions

`khonsu function HasHeatMetalActiveHigherLevels()`

```lua
function HasHeatMetalActiveHigherLevels()
    result3 = HasStatus('HEAT_METAL_3',GetActiveWeapon(context.Target, true),context.Source) | HasStatus('HEAT_METAL_3',GetActiveWeapon(context.Target, false),context.Source) | HasStatus('HEAT_METAL_3',GetActiveArmor(context.Target),context.Source) | HasStatus('HEAT_METAL_3',context.Target,context.Source)
    result4 = HasStatus('HEAT_METAL_4',GetActiveWeapon(context.Target, true),context.Source) | HasStatus('HEAT_METAL_4',GetActiveWeapon(context.Target, false),context.Source) | HasStatus('HEAT_METAL_4',GetActiveArmor(context.Target),context.Source) | HasStatus('HEAT_METAL_4',context.Target,context.Source)
    result = result3 | result4
    return ConditionResult(result.Result, {ConditionError("HasNotHeatMetalActive")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
