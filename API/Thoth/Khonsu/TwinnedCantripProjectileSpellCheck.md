### Full Definitions

`khonsu function TwinnedCantripProjectileSpellCheck()`

```lua
function TwinnedCantripProjectileSpellCheck()
    return IsCantrip() & ~AreaRadiusGreaterThan(0) & SpellTypeIs(SpellType.Projectile) & ~MetamagicExclusionSpells()
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
