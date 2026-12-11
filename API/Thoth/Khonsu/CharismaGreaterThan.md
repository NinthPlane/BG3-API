### Full Definitions

`khonsu function CharismaGreaterThan(value, entity)`

```lua
function CharismaGreaterThan(value, entity)
    entity = entity or context.Target
    return ConditionResult(entity.Charisma > value)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
