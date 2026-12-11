### Full Definitions

`khonsu function IsDamageTypeSlashing()`

```lua
function IsDamageTypeSlashing()
    return ConditionResult(context.HitDescription.GetDamageDoneForType(DamageType.Slashing) > 0)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
