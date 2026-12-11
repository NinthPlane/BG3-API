### Full Definitions

`khonsu function HasMetalArmor(entity)`

```lua
function HasMetalArmor(entity)
    entity = entity or context.Target
    armorEntity = GetActiveArmor(entity)
    if armorEntity.IsValid then
        result = Character(entity) & Tagged('METAL', armorEntity)
        return ConditionResult(result.Result, {ConditionError("HasNotMetalArmor")}, {ConditionError("HasMetalArmor")})
    end
    return ConditionResult(false, {ConditionError("HasNotMetalArmor")}, {ConditionError("HasMetalArmor")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
