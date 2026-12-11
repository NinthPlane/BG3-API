### Full Definitions

`khonsu function InMeleeRange(entity)`

```lua
function InMeleeRange(entity)
    entity = entity or context.Target
    if entity == context.Source then
        return ConditionResult(DistanceToSource() <= 1.5)
    end
    return ConditionResult(DistanceToTarget() <= 1.5)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
