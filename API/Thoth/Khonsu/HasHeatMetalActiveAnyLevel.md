### Full Definitions

`khonsu function HasHeatMetalActiveAnyLevel()`

```lua
function HasHeatMetalActiveAnyLevel()
	local resultWeaponMain = HasAnyStatus({'HEAT_METAL','HEAT_METAL_3','HEAT_METAL_4','HEAT_METAL_5','HEAT_METAL_5','HEAT_METAL_6'}, {}, {},GetActiveWeapon(context.Target, true),context.Source)
	local resultWeaponOff = HasAnyStatus({'HEAT_METAL','HEAT_METAL_3','HEAT_METAL_4','HEAT_METAL_5','HEAT_METAL_5','HEAT_METAL_6'}, {}, {},GetActiveWeapon(context.Target, false),context.Source)
	local resultArmor = HasAnyStatus({'HEAT_METAL','HEAT_METAL_3','HEAT_METAL_4','HEAT_METAL_5','HEAT_METAL_5','HEAT_METAL_6'}, {}, {},GetActiveArmor(context.Target),context.Source)
	local resultCharacter = HasAnyStatus({'HEAT_METAL','HEAT_METAL_3','HEAT_METAL_4','HEAT_METAL_5','HEAT_METAL_5','HEAT_METAL_6'}, {}, {},context.Target,context.Source)
	local result = resultWeaponMain | resultWeaponOff | resultArmor | resultCharacter
    return ConditionResult(result.Result, {ConditionError("HasNotHeatMetalActive")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
