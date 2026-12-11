### Full Definitions

`khonsu function FrostCounterRequirement(entity)`

```lua
function FrostCounterRequirement(entity)
    local entity = entity or context.Target
    return ConditionResult(GetStatusDuration('MAG_FROST', entity) >= 7)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
