### Full Definitions

`khonsu function RushWeaponActionTargetCondition()`

```lua
function RushWeaponActionTargetCondition()
    return (DistanceToTargetGreaterOrEqual(3.0) and not Ally() and Character()) | Item()
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
