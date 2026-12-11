### Description

Returns the primary damage type done by the weapon.

Parameters:

- `_Item`: The weapon being checked
- `_DamageType`: The weapon’s damage type.

### Full Definitions

`query GetBaseWeaponDamageType((ITEM)_Item, [out](STRING)_DamageType)`

### Example(s)

```
PROC
PROC_MOO_Jailbreak_CheckValidTool((ITEM)_Item)
AND
IsWeapon(_Item, 1)
AND
GetBaseWeaponDamageType(_Item, "Bludgeoning")
THEN
DB_MOO_Jailbreak_ToolOnGround(_Item);
```

### See Also

- [IsWeapon](IsWeapon.md)
- [IsRangedWeapon](IsRangedWeapon.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetBaseWeaponDamageType)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetBaseWeaponDamageType)
- [Source](https://docs.baldursgate3.game/index.php?title=GetBaseWeaponDamageType)
