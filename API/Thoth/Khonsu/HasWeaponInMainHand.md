### Full Definitions

`khonsu function HasWeaponInMainHand()`

```lua
function HasWeaponInMainHand()
    result = WieldingWeapon('Melee') | WieldingWeapon('Ammunition')
    return ConditionResult(result.Result, {ConditionError("HasNotWeaponInMainHand")}, {ConditionError("HasWeaponInMainHand")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
