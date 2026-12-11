### Full Definitions

`khonsu function IsRerollInterruptInteresting(entity)`

```lua
function IsRerollInterruptInteresting(entity)
    local entity = entity or context.Target
    local rollSuccess = false
    if context.InterruptedRoll.RollCritical == RollCritical.None then
        rollSuccess = context.InterruptedRoll.Total >= context.InterruptedRoll.Difficulty
    else
        rollSuccess = context.InterruptedRoll.RollCritical == RollCritical.Success
    end

    if Enemy(context.Observer, entity).Result then
        return ConditionResult(rollSuccess)
    end

    return ConditionResult(not rollSuccess)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
