### Description

Returns if the object is a weapon.

Parameters:

- `_Item`: The item checked
- `_Bool`: returns **1** if the item is a weapon and **0** if it is not.

### Full Definitions

`query IsWeapon((ITEM)_Item, [out](INTEGER)_Bool)`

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

- [GetBaseWeaponDamageType](GetBaseWeaponDamageType.md)
- [IsRangedWeapon](IsRangedWeapon.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsWeapon)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsWeapon)
- [Source](https://docs.baldursgate3.game/index.php?title=IsWeapon)
