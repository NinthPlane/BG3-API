### Full Definitions

`khonsu function IsImmuneToDamageType(damageType, entity)`

```lua
function IsImmuneToDamageType(damageType, entity)
    local entity = entity or context.Target
    return ConditionResult(entity.HasAllResistances({damageType}, ResistanceType.Immune))
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
