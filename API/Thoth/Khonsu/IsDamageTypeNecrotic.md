### Full Definitions

`khonsu function IsDamageTypeNecrotic()`

```lua
function IsDamageTypeNecrotic()
    return ConditionResult(context.HitDescription.GetDamageDoneForType(DamageType.Necrotic) > 0)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
