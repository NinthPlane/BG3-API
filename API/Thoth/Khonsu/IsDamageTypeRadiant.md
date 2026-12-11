### Full Definitions

`khonsu function IsDamageTypeRadiant()`

```lua
function IsDamageTypeRadiant()
    return ConditionResult(context.HitDescription.GetDamageDoneForType(DamageType.Radiant) > 0)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
