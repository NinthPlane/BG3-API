### Full Definitions

`khonsu function CanBarbarianGiantShoveWeight()`

```lua
function CanBarbarianGiantShoveWeight()
    strengthMultiplier = 24
   return ConditionResult(context.Source.Strength * strengthMultiplier >= (GetLiftingWeight(context.Target) / 1000),{ConditionError("CanShoveWeight_False")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
