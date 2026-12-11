### Full Definitions

`khonsu function FrozenStatusRemovalDamage()`

```lua
function FrozenStatusRemovalDamage()
    return ConditionResult(context.HitDescription.GetDamageDoneForType(DamageType.Bludgeoning) > 0
    or context.HitDescription.GetDamageDoneForType(DamageType.Thunder) > 0
    or context.HitDescription.GetDamageDoneForType(DamageType.Force) > 0)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
