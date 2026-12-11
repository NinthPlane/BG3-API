### Full Definitions

`khonsu function StatusGroupDurationEqual(entity, stringStatusGroupName, number)`

```lua
function StatusGroupDurationEqual(entity, stringStatusGroupName, number)
    local entity = entity or context.Target
    local number = number or 0
    return ConditionResult(math.floor(GetStatusDuration(stringStatusGroupName, entity)) == number)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
