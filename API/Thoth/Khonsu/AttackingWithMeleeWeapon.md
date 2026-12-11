### Full Definitions

`khonsu function AttackingWithMeleeWeapon(entity)`

```lua
function AttackingWithMeleeWeapon(entity)
    entity = entity or context.Target
    return HasWeaponProperty(WeaponProperties.Melee, GetAttackWeapon(entity))
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
