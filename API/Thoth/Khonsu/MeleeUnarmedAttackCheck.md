### Full Definitions

`khonsu function MeleeUnarmedAttackCheck()`

```lua
function MeleeUnarmedAttackCheck()
    return HasStringInSpellRoll('MeleeUnarmedAttack') & ~SpellTypeIs(SpellType.Throw)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
