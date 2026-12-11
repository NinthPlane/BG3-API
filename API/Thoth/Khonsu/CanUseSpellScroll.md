### Full Definitions

`khonsu function CanUseSpellScroll(spell, entity)`

```lua
function CanUseSpellScroll(spell, entity)
    local entity = entity or context.Source
    return ~AreSpellScrollsClassRestricted() | IsSpellAvailableFromClass(spell, entity)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
