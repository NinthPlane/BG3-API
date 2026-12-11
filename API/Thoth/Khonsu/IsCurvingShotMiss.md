### Full Definitions

`khonsu function IsCurvingShotMiss()`

```lua
function IsCurvingShotMiss()
    local isMiss = (context.InterruptedRoll.Total < context.InterruptedRoll.Difficulty) or (context.InterruptedRoll.NaturalRoll == 1)
    return ConditionResult(isMiss)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
