### Full Definitions

`khonsu function Sharpshooter(entity)`

```lua
function Sharpshooter(entity)
    entity = entity or context.Source
    return WieldingWeapon('Ammunition', false, false, entity) & IsRangedWeaponAttack() & IsProficientWith(entity, GetAttackWeapon(entity))
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
