### Full Definitions

`khonsu function IsResistantToFireOrCold(entity)`

```lua
function IsResistantToFireOrCold(entity)
    local entity = entity or context.Target
    return ConditionResult(entity.HasAnyResistances({DamageType.Fire, DamageType.Cold}, ResistanceType.Resistant))
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
