### Full Definitions

`khonsu function ManeuverAndWeaponActionCheck()`

```lua
function ManeuverAndWeaponActionCheck()
    return (HasStringInSpellRoll('ManeuverSaveDC') | HasStringInFunctorConditions('ManeuverSaveDC'))
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
