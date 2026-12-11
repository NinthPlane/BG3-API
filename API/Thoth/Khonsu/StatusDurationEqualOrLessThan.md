### Full Definitions

`khonsu function StatusDurationEqualOrLessThan(entity, stringStatusName, number)`

```lua
function StatusDurationEqualOrLessThan(entity, stringStatusName, number)
    local entity = entity or context.Target
    local number = number or 0
    return ConditionResult(GetStatusDuration(stringStatusName, entity) <= number)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
