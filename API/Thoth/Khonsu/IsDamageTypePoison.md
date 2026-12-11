### Full Definitions

`khonsu function IsDamageTypePoison()`

```lua
function IsDamageTypePoison()
    return ConditionResult(context.HitDescription.GetDamageDoneForType(DamageType.Poison) > 0)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
