### Full Definitions

`khonsu function HasSpellRangeEqualOrLessThan(value, entity)`

```lua
function HasSpellRangeEqualOrLessThan(value, entity)
    local entity = entity or context.Target
    return ConditionResult(GetSpellTargetRadius(entity) <= value)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
