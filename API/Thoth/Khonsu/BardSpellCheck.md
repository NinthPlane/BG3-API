### Full Definitions

`khonsu function BardSpellCheck()`

```lua
function BardSpellCheck()
    return (~HasStringInSpellRoll('WeaponAttack') & ~HasStringInSpellRoll('UnarmedAttack') & ~SpellId('Projectile_Jump') & ~SpellId('Target_CuttingWords') & ~SpellId('Target_StageFright')) |  HasSpellFlag(SpellFlags.Spell)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
