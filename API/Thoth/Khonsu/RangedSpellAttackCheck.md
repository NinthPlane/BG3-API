### Full Definitions

`khonsu function RangedSpellAttackCheck()`

```lua
function RangedSpellAttackCheck()
    return TargetRadiusGreaterThan(1.5) & HasStringInSpellRoll('AttackType.RangedSpellAttack') & (HasSpellFlag(SpellFlags.Spell) | NonSpellMetamagicAbilities())
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
