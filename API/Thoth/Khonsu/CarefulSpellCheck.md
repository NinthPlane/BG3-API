### Full Definitions

`khonsu function CarefulSpellCheck()`

```lua
function CarefulSpellCheck()
    return HasStringInSpellRoll('SavingThrow') & (HasSpellFlag(SpellFlags.Spell) | NonSpellMetamagicAbilities()) & (~HasStringInSpellConditions('Ally()') | HasStringInSpellConditions('SculptSpells'))
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
