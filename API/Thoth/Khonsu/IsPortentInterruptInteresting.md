### Full Definitions

`khonsu function IsPortentInterruptInteresting(value, entity)`

```lua
function IsPortentInterruptInteresting(value, entity)
    local entity = entity or context.Target
    local value = value or 0
    local rollSuccess = context.InterruptedRoll.Total >= context.InterruptedRoll.Difficulty
    local bonus = context.InterruptedRoll.Total - context.InterruptedRoll.NaturalRoll

    if Enemy(context.Observer, entity).Result then
        local result = rollSuccess and ((value == 1) or ((context.InterruptedRoll.NaturalRoll > value) and (context.InterruptedRoll.Difficulty > (value + bonus))))
        return ConditionResult(result)
    end

    local result = not rollSuccess and ((value == 20) or ((context.InterruptedRoll.NaturalRoll < value) and (context.InterruptedRoll.Difficulty <= (value + bonus))))
    return ConditionResult(result)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
