### Full Definitions

`khonsu function AttackingWithRangedWeapon(entity)`

```lua
function AttackingWithRangedWeapon(entity)
    entity = entity or context.Target
    return HasWeaponProperty(WeaponProperties.Ammunition, GetAttackWeapon(entity))
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
