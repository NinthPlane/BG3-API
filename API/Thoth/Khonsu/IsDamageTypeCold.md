### Full Definitions

`khonsu function IsDamageTypeCold()`

```lua
function IsDamageTypeCold()
    return ConditionResult(context.HitDescription.GetDamageDoneForType(DamageType.Cold) > 0)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
