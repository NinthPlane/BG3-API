### Full Definitions

`khonsu function HasWeapon(entity, mainHand)`

```lua
function HasWeapon(entity, mainHand)
    local entity = entity or context.Target
    local weaponEntity = GetActiveWeapon(entity, mainHand)
    if weaponEntity.IsValid then
        result = Character(entity)
        return ConditionResult(result.Result, {ConditionError("HasNotWeapon")}, {ConditionError("HasWeapon")})
    end
    return ConditionResult(false, {ConditionError("HasNotWeapon")}, {ConditionError("HasWeapon")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
