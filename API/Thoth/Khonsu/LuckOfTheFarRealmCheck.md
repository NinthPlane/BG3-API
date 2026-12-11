### Full Definitions

`khonsu function LuckOfTheFarRealmCheck()`

```lua
function LuckOfTheFarRealmCheck()
    local notCrit = context.InterruptedRoll.NaturalRoll < 20 and context.InterruptedRoll.NaturalRoll > 1
    local isHit = context.InterruptedRoll.Total >= context.InterruptedRoll.Difficulty

    return ConditionResult(notCrit and isHit)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
