### Full Definitions

`khonsu function IsMetalItem(entity)`

```lua
function IsMetalItem(entity)
    entity = entity or context.Target
    result = Item(entity) & Tagged('METAL', entity)
    return ConditionResult(result.Result, {ConditionError("IsNotMetalItem")}, {ConditionError("IsMetalItem")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
