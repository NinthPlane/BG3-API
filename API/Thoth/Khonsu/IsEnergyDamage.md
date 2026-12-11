### Full Definitions

`khonsu function IsEnergyDamage()`

```lua
function IsEnergyDamage()
    local result = context.HitDescription.GetDamageDoneForType(DamageType.Acid) > 0
    or context.HitDescription.GetDamageDoneForType(DamageType.Cold) > 0
    or context.HitDescription.GetDamageDoneForType(DamageType.Fire) > 0
    or context.HitDescription.GetDamageDoneForType(DamageType.Lightning) > 0
    or context.HitDescription.GetDamageDoneForType(DamageType.Thunder) > 0
    return ConditionResult(result)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
