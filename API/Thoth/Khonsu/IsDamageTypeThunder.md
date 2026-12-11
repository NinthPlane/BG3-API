### Full Definitions

`khonsu function IsDamageTypeThunder()`

```lua
function IsDamageTypeThunder()
    return ConditionResult(context.HitDescription.GetDamageDoneForType(DamageType.Thunder) > 0)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
