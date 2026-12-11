### Full Definitions

`khonsu function MissingHPGreaterThan(value, entity)`

```lua
function MissingHPGreaterThan(value, entity)
    entity = entity or context.Target
    return ConditionResult((entity.MaxHP - entity.HP) > value)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
