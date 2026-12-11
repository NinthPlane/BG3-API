### Full Definitions

`khonsu function IsUnarmedAttack()`

```lua
function IsUnarmedAttack()
    result = context.HitDescription.AttackType == AttackType.MeleeUnarmedAttack
    or context.HitDescription.AttackType == AttackType.RangedUnarmedAttack
	return ConditionResult(result)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
