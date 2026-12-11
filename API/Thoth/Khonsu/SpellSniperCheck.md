### Full Definitions

`khonsu function SpellSniperCheck()`

```lua
function SpellSniperCheck()
    return TargetRadiusGreaterThan(1.5) & ~AreaRadiusGreaterThan(0) & HasSpellFlag(SpellFlags.Spell) & ~HasFunctor(StatsFunctorType.Summon) & (SpellTypeIs(SpellType.Target) | SpellTypeIs(SpellType.Projectile))
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
