### Full Definitions

`khonsu function StatusGroupDurationMoreThan(entity, stringStatusGroupName, number)`

```lua
function StatusGroupDurationMoreThan(entity, stringStatusGroupName, number)
    local entity = entity or context.Target
    local number = number or 0
    return ConditionResult(GetStatusDuration(stringStatusGroupName, entity) > number)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
