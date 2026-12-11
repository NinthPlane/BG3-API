### Full Definitions

`khonsu function GreaterNecromancySpellFilter()`

```lua
function GreaterNecromancySpellFilter()
    return (HasUseCosts('SpellSlot') | HasUseCosts('WarlockSpellSlot')) & SpellSchoolFilter(SpellSchool.Necromancy) & ~HasCantripSpellLevel() & SpellLevelEqualOrLessThan(GetStatusDuration('MAG_GREATER_NECROMANCY_LIFE_ESSENCE'))
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
