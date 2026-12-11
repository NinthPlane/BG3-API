### Full Definitions

`khonsu function IsCantrip()`

```lua
function IsCantrip()
    return HasCantripSpellLevel() & 
    HasSpellFlag(SpellFlags.Spell) & 
    ~HasUseCosts('SpellSlot') & 
    ~HasUseCosts('KiPoint') & 
    ~HasUseCosts('WarlockSpellSlot') & 
    ~HasUseCosts('ArcaneRecoveryPoint') & 
    ~HasUseCosts('NaturalRecoveryPoint') & 
    ~HasUseCosts('WildShape')
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
