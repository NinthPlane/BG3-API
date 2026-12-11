### Full Definitions

`khonsu function ForceConduitBlastRequirement(entity)`

```lua
function ForceConduitBlastRequirement(entity)
    local entity = entity or context.Target
    return ConditionResult(GetStatusDuration('MAG_ZOC_FORCE_CONDUIT', entity) >= 5)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
