### Full Definitions

`khonsu function HeightenedNecromancySpellCheck()`

```lua
function HeightenedNecromancySpellCheck()
    return (HasStringInSpellRoll('SavingThrow') | HasStringInFunctorConditions('SavingThrow') | HasStringInSpellRoll('SpellAutoResolveOnAlly')) &
    (HasSpellFlag(SpellFlags.Spell) & IsSpellOfSchool(SpellSchool.Necromancy))
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
