### Full Definitions

`khonsu function IsResistantToFireAndCold(entity)`

```lua
function IsResistantToFireAndCold(entity)
    local entity = entity or context.Target
    return ConditionResult(entity.HasAllResistances({DamageType.Fire, DamageType.Cold}, ResistanceType.Resistant))
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
