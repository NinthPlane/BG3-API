### Full Definitions

`khonsu function HasHPLessThan(value, entity)`

```lua
function HasHPLessThan(value, entity)
    entity = entity or context.Target
    if (entity.IsValid) then
        return ConditionResult(entity.HP < value)
    end
    return ConditionResult(false)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
