### Full Definitions

`khonsu function IsWeaponAttackAttackDescription()`

```lua
function IsWeaponAttackAttackDescription()
    result = context.AttackDescription.AttackType == AttackType.RangedWeaponAttack
    or context.AttackDescription.AttackType == AttackType.MeleeWeaponAttack
    or context.AttackDescription.AttackType == AttackType.RangedOffHandWeaponAttack
    or context.AttackDescription.AttackType == AttackType.MeleeOffHandWeaponAttack
	return ConditionResult(result)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
