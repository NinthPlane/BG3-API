### Full Definitions

`khonsu function MaximumHigherStackableStatus(entity, stringStatusGroupName)`

```lua
function MaximumHigherStackableStatus(entity, stringStatusGroupName)
    local entity = entity or context.Target
    return ConditionResult(GetStatusDuration(stringStatusGroupName, entity) > 10)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
