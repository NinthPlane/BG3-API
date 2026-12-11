### Full Definitions

`khonsu function HasMetalWeaponInAnyHand(entity)`

```lua
function HasMetalWeaponInAnyHand(entity)
    entity = entity or context.Target
    result = Character(entity) & (HasMetalWeapon(entity, true) | HasMetalWeapon(entity, false))
    return ConditionResult(result.Result, {ConditionError("HasNotMetalWeapon")}, {ConditionError("HasMetalWeapon")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
