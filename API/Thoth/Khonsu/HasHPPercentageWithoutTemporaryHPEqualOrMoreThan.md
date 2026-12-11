### Full Definitions

`khonsu function HasHPPercentageWithoutTemporaryHPEqualOrMoreThan(value, entity)`

```lua
function HasHPPercentageWithoutTemporaryHPEqualOrMoreThan(value, entity)
    entity = entity or context.Target
    return ConditionResult(entity.HPPercentageWithoutTemporaryHP >= value)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
