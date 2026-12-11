### Full Definitions

`khonsu function MentalFatigueDischargeRequirement(entity)`

```lua
function MentalFatigueDischargeRequirement(entity)
    local entity = entity or context.Target
    return ConditionResult(GetStatusDuration('MAG_PSYCHIC_MENTAL_FATIGUE', entity) >= 5)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
