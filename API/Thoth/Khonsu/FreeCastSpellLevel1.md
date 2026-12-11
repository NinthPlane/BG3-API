### Full Definitions

`khonsu function FreeCastSpellLevel1()`

```lua
function FreeCastSpellLevel1()
    return (IsSpellLevel(1) & HasUseCosts('SpellSlot') & HasSpellFlag(SpellFlags.Spell) & ~MetamagicExclusionSpells())
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
