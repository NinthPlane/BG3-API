### Full Definitions

`khonsu function CanThrowWeight()`

```lua
function CanThrowWeight()
    return ConditionResult(context.Source.Strength * context.Source.Strength * 0.2 >= (GetLiftingWeight(context.Target, not IsInInventory(context.Target)) / 1000),{ConditionError("CanThrowWeight_False")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
