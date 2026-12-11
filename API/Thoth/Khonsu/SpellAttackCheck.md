### Full Definitions

`khonsu function SpellAttackCheck()`

```lua
function SpellAttackCheck()
    return (HasStringInSpellRoll('Attack') & HasSpellFlag(SpellFlags.Spell))
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
