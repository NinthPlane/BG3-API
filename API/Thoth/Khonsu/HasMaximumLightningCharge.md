### Full Definitions

`khonsu function HasMaximumLightningCharge(entity)`

```lua
function HasMaximumLightningCharge(entity)
    local entity = entity or context.Target
    return ConditionResult(GetStatusDuration('MAG_CHARGED_LIGHTNING', entity) > 7)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
