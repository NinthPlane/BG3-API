### Full Definitions

`khonsu function ClassLevelHigherOrEqualThan(level, class, entity)`

```lua
function ClassLevelHigherOrEqualThan(level, class, entity)
    local entity = entity or context.Source
    return ConditionResult(entity.GetClassLevel(class) >= level)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
