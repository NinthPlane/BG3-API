### Full Definitions

`khonsu function HeatMetalReapplyCheck(ability, dc)`

```lua
function HeatMetalReapplyCheck(ability, dc)
    mainWeaponEntity = GetActiveWeapon(context.Target, true)
    mainWeapon = false
    if mainWeaponEntity.IsValid then
        mainWeapon = HasStatus('HEAT_METAL', weaponEntity,context.Source).Result
    end
    offWeaponEntity = GetActiveWeapon(context.Target, false)
    offWeapon = false
    if offWeaponEntity.IsValid then
        offWeapon = HasStatus('HEAT_METAL', weaponEntity,context.Source).Result
    end
    weapon = mainWeapon or offWeapon
    if weapon then
        st = ~SavingThrow(ability, dc)
        return ConditionResult(st.Result,{},{},st.Chance)
    end
    return ConditionResult(weapon,{},{},1.0)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
