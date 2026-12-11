### Full Definitions

`khonsu function CanPickUpWeight()`

```lua
function CanPickUpWeight()
    return ConditionResult(context.Source.Strength * context.Source.Strength * 0.2 >= (GetLiftingWeight(context.Target, false) / 1000),{ConditionError("CanPickUpWeight_False")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
