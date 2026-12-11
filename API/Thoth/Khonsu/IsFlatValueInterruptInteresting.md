### Full Definitions

`khonsu function IsFlatValueInterruptInteresting(max, entity)`

```lua
function IsFlatValueInterruptInteresting(max, entity)
    local entity = entity or context.Target
    local max = max or 0
    if context.InterruptedRoll.RollCritical ~= RollCritical.None then
        return ConditionResult(false, {ConditionError("IsCriticalFailSuccess")})
    end

    local rollSuccess = context.InterruptedRoll.Total >= context.InterruptedRoll.Difficulty

    if Enemy(context.Observer, entity).Result then
        local result = rollSuccess and ((context.InterruptedRoll.Total - context.InterruptedRoll.Difficulty) < max)
        return ConditionResult(result)
    end

    local result = not rollSuccess and ((context.InterruptedRoll.Difficulty - context.InterruptedRoll.Total) <= max)
    return ConditionResult(result)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
