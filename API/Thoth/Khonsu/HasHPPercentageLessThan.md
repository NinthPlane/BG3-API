### Full Definitions

`khonsu function HasHPPercentageLessThan(value, entity)`

```lua
function HasHPPercentageLessThan(value, entity)
    entity = entity or context.Target
    return ConditionResult(entity.HPPercentage < value)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
