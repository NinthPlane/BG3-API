### Full Definitions

`khonsu function IsDamageTypePsychic()`

```lua
function IsDamageTypePsychic()
    return ConditionResult(context.HitDescription.GetDamageDoneForType(DamageType.Psychic) > 0)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
