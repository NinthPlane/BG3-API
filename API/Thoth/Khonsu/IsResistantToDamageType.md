### Full Definitions

`khonsu function IsResistantToDamageType(damageType, entity)`

```lua
function IsResistantToDamageType(damageType, entity)
    local entity = entity or context.Target
    return ConditionResult(entity.HasAllResistances({damageType}, ResistanceType.Resistant))
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
