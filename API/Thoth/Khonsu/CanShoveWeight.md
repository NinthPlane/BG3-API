### Full Definitions

`khonsu function CanShoveWeight()`

```lua
function CanShoveWeight()
    strengthMultiplier = 12
    if HasStatus('ENLARGE', context.Source).Result then
        strengthMultiplier = 28.2
    end
    if HasStatus('REDUCE', context.Source).Result then
        strengthMultiplier = 5.1
    end
   return ConditionResult(context.Source.Strength * strengthMultiplier >= (GetLiftingWeight(context.Target) / 1000),{ConditionError("CanShoveWeight_False")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
