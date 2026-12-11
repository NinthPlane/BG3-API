### Full Definitions

`khonsu function HasWeightGreaterThan(value, entity)`

```lua
function HasWeightGreaterThan(value, entity)
    entity = entity or context.Target
    return ConditionResult(entity.Weight > value)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
