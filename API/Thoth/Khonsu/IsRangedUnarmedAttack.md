### Full Definitions

`khonsu function IsRangedUnarmedAttack()`

```lua
function IsRangedUnarmedAttack()
    result = context.HitDescription.AttackType == AttackType.RangedUnarmedAttack
    return ConditionResult(result)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
