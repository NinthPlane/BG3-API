### Full Definitions

`khonsu function IsPhysicalDamage()`

```lua
function IsPhysicalDamage()
    local result = context.HitDescription.GetDamageDoneForType(DamageType.Slashing) > 0
    or context.HitDescription.GetDamageDoneForType(DamageType.Piercing) > 0
    or context.HitDescription.GetDamageDoneForType(DamageType.Bludgeoning) > 0
    return ConditionResult(result)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
