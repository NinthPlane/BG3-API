### Full Definitions

`khonsu function WeaponAttackRollAbility(ability)`

```lua
function WeaponAttackRollAbility(ability)
    return IsWeaponAttack() & ConditionResult(context.HitDescription.AttackAbility == ability)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
