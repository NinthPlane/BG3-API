### Full Definitions

`khonsu function HasMetalWeapon(entity, mainHand)`

```lua
function HasMetalWeapon(entity, mainHand)
    entity = entity or context.Target
    weaponEntity = GetActiveWeapon(entity, mainHand)
    if weaponEntity.IsValid then
        result = Character(entity) & Tagged('METAL', weaponEntity)
        return ConditionResult(result.Result, {ConditionError("HasNotMetalWeapon")}, {ConditionError("HasMetalWeapon")})
    end
    return ConditionResult(false, {ConditionError("HasNotMetalWeapon")}, {ConditionError("HasMetalWeapon")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
