### Full Definitions

`khonsu function IsDamageTypePiercing()`

```lua
function IsDamageTypePiercing()
    return ConditionResult(context.HitDescription.GetDamageDoneForType(DamageType.Piercing) > 0)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
