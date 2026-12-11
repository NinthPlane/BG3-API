### Full Definitions

`khonsu function RadiatingOrbBlindDuration(entity)`

```lua
function RadiatingOrbBlindDuration(entity)
    local entity = entity or context.Target
    return ConditionResult(GetStatusDuration('MAG_RADIANT_RADIATING_ORB', entity) >= 5)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
