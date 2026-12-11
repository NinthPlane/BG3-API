### Full Definitions

`khonsu function IsMovementSpell()`

```lua
function IsMovementSpell()
    return SpellCategoryIs(SpellCategory.Jump) | SpellTypeIs(SpellType.Rush)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
