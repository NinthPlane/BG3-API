### Full Definitions

`khonsu function HasHexbladeWeapon(entity, mainHand)`

```lua
function HasHexbladeWeapon(entity, mainHand)
    local entity = entity or context.Source
    local weaponEntity = GetActiveWeapon(entity, true)
    if weaponEntity.IsValid then
        result = Character(entity) & HasStatus('HEXBLADE_BIND', weaponEntity)
        return ConditionResult(result.Result, {ConditionError("HasNotHexbladeWeapon")}, {ConditionError("HasHexbladeWeapon")})
    end
    return ConditionResult(false, {ConditionError("HasNotHexbladeWeapon")}, {ConditionError("HasHexbladeWeapon")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
