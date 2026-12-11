### Full Definitions

`khonsu function HasActionType(actionType, entity)`

```lua
function HasActionType(actionType, entity)
    local entity = entity or context.Target
    local actionTypes = entity.ActionTypes
    if actionTypes ~= nil then
        for _, type in ipairs(actionTypes.ActionTypes) do
            if type == actionType then
                return ConditionResult(true)
            end
        end
    end
    return ConditionResult(false)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
