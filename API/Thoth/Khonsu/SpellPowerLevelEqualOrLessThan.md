### Full Definitions

`khonsu function SpellPowerLevelEqualOrLessThan(value)`

```lua
function SpellPowerLevelEqualOrLessThan(value)
    return ConditionResult(context.HitDescription.SpellPowerLevel <= value)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
