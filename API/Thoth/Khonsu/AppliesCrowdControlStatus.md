### Full Definitions

`khonsu function AppliesCrowdControlStatus(entity)`

```lua
function AppliesCrowdControlStatus(entity)
    local entity = entity or context.Target
    local ccStatuses = {
        'SG_Fleeing',
        'SG_Incapacitated',
        'SG_Stunned',
        'SG_Unconscious',
        'SG_Restrained',
        'SG_Prone',
        'SG_Polymorph',
        'SG_Dominated',
        'DISARM'
    }

    for i,v in ipairs(ccStatuses) do
        if PassiveHasStatus(v).Result then
            if (not IsImmuneToStatus(v, entity).Result) then
                return ConditionResult(true)
            end
        end
        if SpellHasStatus(v).Result then
            if (not IsImmuneToStatus(v, entity).Result) then
                return ConditionResult(true)
            end
        end
    end

    return ConditionResult(false)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
