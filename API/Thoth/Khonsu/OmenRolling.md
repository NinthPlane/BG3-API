### Full Definitions

`khonsu function OmenRolling(status, diceType, DC)`

```lua
function OmenRolling(status, diceType, DC)
        if HasStatus(status).Result then
        return ConditionResult(false)
    end
        return RollDieAgainstPercent(diceType, DC)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
