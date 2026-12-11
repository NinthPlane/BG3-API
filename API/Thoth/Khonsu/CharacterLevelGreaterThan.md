### Full Definitions

`khonsu function CharacterLevelGreaterThan(value, entity)`

```lua
function CharacterLevelGreaterThan(value, entity)
    entity = entity or context.Source
    return ConditionResult(entity.Level > value, {ConditionError("IsNotCharacterLevelGreaterThan")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
