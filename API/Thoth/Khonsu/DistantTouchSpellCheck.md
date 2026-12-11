### Full Definitions

`khonsu function DistantTouchSpellCheck()`

```lua
function DistantTouchSpellCheck()
    return TargetRadiusGreaterThan(0) & ~TargetRadiusGreaterThan(1.5) & (HasSpellFlag(SpellFlags.Spell) | NonSpellMetamagicAbilities()) & ~SpellTypeIs(SpellType.Zone) & ~SpellTypeIs(SpellType.Shout)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
