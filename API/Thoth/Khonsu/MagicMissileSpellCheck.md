### Full Definitions

`khonsu function MagicMissileSpellCheck()`

```lua
function MagicMissileSpellCheck()
    return SpellId('Projectile_MAG_MagicMissile_Shot')
    | SpellId('Projectile_UND_MagicMissile_SocietyOfBrilliance_Amulet') 
    | SpellId('Projectile_MagicMissile')
    | SpellId('Projectile_MagicMissile_MindFlayer')
    | IsSpellChildOrVariantFromContext('Projectile_MagicMissile')
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
