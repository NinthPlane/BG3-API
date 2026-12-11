### Full Definitions

`khonsu function HasHPPercentageEqualOrMoreThan(value, entity)`

```lua
function HasHPPercentageEqualOrMoreThan(value, entity)
    entity = entity or context.Target
    return ConditionResult(entity.HPPercentage >= value)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
