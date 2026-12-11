### Full Definitions

`khonsu function ChargedLightningAuraRequirement(entity)`

```lua
function ChargedLightningAuraRequirement(entity)
    local entity = entity or context.Target
    return ConditionResult(GetStatusDuration('MAG_CHARGED_LIGHTNING', entity) >= 3)
end    
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
