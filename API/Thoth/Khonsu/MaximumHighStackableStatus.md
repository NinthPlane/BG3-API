### Full Definitions

`khonsu function MaximumHighStackableStatus(entity, stringStatusGroupName)`

```lua
function MaximumHighStackableStatus(entity, stringStatusGroupName)
    local entity = entity or context.Target
    return ConditionResult(GetStatusDuration(stringStatusGroupName, entity) > 7)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
