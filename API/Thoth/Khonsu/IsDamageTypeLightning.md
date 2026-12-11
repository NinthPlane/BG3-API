### Full Definitions

`khonsu function IsDamageTypeLightning()`

```lua
function IsDamageTypeLightning()
    return ConditionResult(context.HitDescription.GetDamageDoneForType(DamageType.Lightning) > 0)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
