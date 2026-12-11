### Full Definitions

`khonsu function StatusDurationEqualOrMoreThan(entity, stringStatusName, number)`

```lua
function StatusDurationEqualOrMoreThan(entity, stringStatusName, number)
    local entity = entity or context.Target
    local number = number or 0
    return ConditionResult(GetStatusDuration(stringStatusName, entity) >= number)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
