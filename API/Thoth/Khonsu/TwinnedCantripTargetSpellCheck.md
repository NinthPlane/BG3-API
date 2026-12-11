### Full Definitions

`khonsu function TwinnedCantripTargetSpellCheck()`

```lua
function TwinnedCantripTargetSpellCheck()
    return IsCantrip() & TargetRadiusGreaterThan(1.5) & ~AreaRadiusGreaterThan(0) & SpellTypeIs(SpellType.Target) & ~HasFunctor(StatsFunctorType.Summon) & ~MetamagicExclusionSpells()
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
