### Full Definitions

`khonsu function IsSavingThrow()`

```lua
function IsSavingThrow()
    return (HasStringInSpellRoll('SavingThrow') | HasStringInFunctorConditions('SavingThrow') | HasDamageEffectFlag(DamageFlags.SavingThrow))
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
