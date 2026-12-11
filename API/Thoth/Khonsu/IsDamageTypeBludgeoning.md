### Full Definitions

`khonsu function IsDamageTypeBludgeoning()`

```lua
function IsDamageTypeBludgeoning()
    return ConditionResult(context.HitDescription.GetDamageDoneForType(DamageType.Bludgeoning) > 0)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
