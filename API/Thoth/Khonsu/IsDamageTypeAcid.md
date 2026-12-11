### Full Definitions

`khonsu function IsDamageTypeAcid()`

```lua
function IsDamageTypeAcid()
    return ConditionResult(context.HitDescription.GetDamageDoneForType(DamageType.Acid) > 0)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
