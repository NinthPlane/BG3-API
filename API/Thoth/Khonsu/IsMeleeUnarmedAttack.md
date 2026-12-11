### Full Definitions

`khonsu function IsMeleeUnarmedAttack()`

```lua
function IsMeleeUnarmedAttack()
    result = context.HitDescription.AttackType == AttackType.MeleeUnarmedAttack
    return ConditionResult(result)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
