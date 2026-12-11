### Full Definitions

`khonsu function AttackedWithPassiveSourceWeapon()`

```lua
function AttackedWithPassiveSourceWeapon()
    result = IsPassiveSource(context.Passive, GetAttackWeapon(), context.Source) | IsPassiveSource(context.Passive, GetAttackWeapon(), GetAttackWeapon()) | IsPassiveOwner(context.Passive, GetAttackWeapon(), context.Source) | IsPassiveOwner(context.Passive, GetAttackWeapon(), GetAttackWeapon())
    return result
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
