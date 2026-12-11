### Full Definitions

`khonsu function HasTemporaryHP(value, entity)`

```lua
function HasTemporaryHP(value, entity)
    entity = entity or context.Target
    value = value or 0
    return ConditionResult(entity.TemporaryHP > value)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
