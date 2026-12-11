### Full Definitions

`khonsu function HybridCasterWeaponActionDC()`

```lua
function HybridCasterWeaponActionDC()
    return math.max(SourceSpellDC(-10), ManeuverSaveDC()+2) -- Passing a negative fallback to the SourceSpellDC because we don't want the default 10 to max over ManeuverSaveDC
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
