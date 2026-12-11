### Full Definitions

`khonsu function HasLiftingWeightGreaterThan(value, entity, checkStacks)`

```lua
function HasLiftingWeightGreaterThan(value, entity, checkStacks)
    entity = entity or context.Target
    return ConditionResult(GetLiftingWeight(entity, checkStacks) > value)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
