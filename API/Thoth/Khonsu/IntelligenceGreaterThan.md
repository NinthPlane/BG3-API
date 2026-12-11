### Full Definitions

`khonsu function IntelligenceGreaterThan(value, entity)`

```lua
function IntelligenceGreaterThan(value, entity)
    entity = entity or context.Target
    local errorTrue = {ConditionError("IntelligenceGreaterThan_True", {ConditionErrorData.MakeFromNumber(value, EErrorDataType.SimpleNumber)})}
    local errorFalse = {ConditionError("IntelligenceGreaterThan_False", {ConditionErrorData.MakeFromNumber(1+value, EErrorDataType.SimpleNumber)})}
    return ConditionResult(entity.Intelligence > value, errorFalse, errorTrue)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
