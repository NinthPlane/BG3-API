### Full Definitions

`khonsu function NetRemovalCondition(entity)`

```lua
function NetRemovalCondition(entity)
    entity = entity or context.HitDescription
    result = (entity.GetDamageDoneForType(DamageType.Fire) > 0) or (entity.GetDamageDoneForType(DamageType.Slashing) > 0)
    return ConditionResult(result)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
