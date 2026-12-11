### Full Definitions

`khonsu function HasHPMoreThan(value, entity)`

```lua
function HasHPMoreThan(value, entity)
    entity = entity or context.Target
    return ConditionResult(entity.HP > value)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
