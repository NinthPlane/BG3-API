### Full Definitions

`khonsu function IsLastConditionRollSuccess(conditionRollType)`

```lua
function IsLastConditionRollSuccess(conditionRollType)
    try
        conditionRoll = context.HitDescription.GetLastConditionRoll(conditionRollType)
    catch e then
        if ls.CheckType(e, ls.error.UnsupportedAttributeType) or ls.CheckType(e, ls.error.NotFound) then
            return ConditionResult(false)
        else
            return ConditionResult(false)
        end
    end
    return ConditionResult(conditionRoll.Total >= conditionRoll.Difficulty)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
