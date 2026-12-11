### Full Definitions

`khonsu function DistanceToEntityGreaterThan(value, from, to)`

```lua
function DistanceToEntityGreaterThan(value, from, to)
    local from = from or context.SourcePosition
    local to = to or context.Target
    return ConditionResult(DistanceToEntityHitBounds(from, to) > value)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
