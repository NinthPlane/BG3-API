### Full Definitions

`khonsu function IsDischargingLightning(entity)`

```lua
function IsDischargingLightning(entity)
    local entity = entity or context.Target
    return ConditionResult(GetStatusDuration('MAG_CHARGED_LIGHTNING', entity) >= 5)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
