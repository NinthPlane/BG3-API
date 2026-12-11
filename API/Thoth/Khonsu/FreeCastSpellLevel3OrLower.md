### Full Definitions

`khonsu function FreeCastSpellLevel3OrLower()`

```lua
function FreeCastSpellLevel3OrLower()
    return ((IsSpellLevel(1) | IsSpellLevel(2) | IsSpellLevel(3)) & HasUseCosts('SpellSlot') & HasSpellFlag(SpellFlags.Spell) & ~MetamagicExclusionSpells())
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
