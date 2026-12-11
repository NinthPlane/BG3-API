### Full Definitions

`khonsu function HeatMetalInitialCheck(ability, dc)`

```lua
function HeatMetalInitialCheck(ability, dc)
    weapon = HasMetalWeapon(context.Target, true) | HasMetalWeapon(context.Target, false)
    if weapon.Result then
        st = ~SavingThrow(ability, dc)
        return ConditionResult(st.Result,{},{},st.Chance)
    end
    return ConditionResult(weapon.Result,{},{},1.0)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
