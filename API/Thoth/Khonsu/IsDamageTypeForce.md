### Full Definitions

`khonsu function IsDamageTypeForce()`

```lua
function IsDamageTypeForce()
    return ConditionResult(context.HitDescription.GetDamageDoneForType(DamageType.Force) > 0)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
