### Full Definitions

`khonsu function ReverberationBlastRequirement(entity)`

```lua
function ReverberationBlastRequirement(entity)
    local entity = entity or context.Target
    return ConditionResult(GetStatusDuration('MAG_THUNDER_REVERBERATION', entity) >= 5)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
