### Full Definitions

`khonsu function CanUseWeaponActions()`

```lua
function CanUseWeaponActions()
    return not Tagged('AI_BLOCKWEAPONACTIONS') | Player()
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
