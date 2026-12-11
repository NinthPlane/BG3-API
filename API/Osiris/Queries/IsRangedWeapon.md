### Description

Returns whether the object is a weapon.

Parameters:

- `_Item`: the object checked
- `_IncludeThrown`: if **1**, thrown weapons are included
- `_Bool`: returns **1** if it is a ranged (or thrown, see above) weapon, or **0** if it is not.

### Full Definitions

`query IsRangedWeapon((ITEM)_Item, (INTEGER)_IncludeThrown, [out](INTEGER)_Bool)`

### Example(s)

```
IF
Equipped(_Item, _Player)
AND
DB_Players((CHARACTER)_Player)
AND
IsRangedWeapon(_Item, 1, 1)
AND
DB_GLO_Tutorials_TrackedTimers((GUIDSTRING)_Player, "Tutorials_TemporaryEquipmentTutSuppression", "Finished")
THEN
PROC_ShowUnifiedTutorialForPlayer((CHARACTER)_Player, (UNIFIEDTUTORIAL)_Ranged_Attacks);
```

### See Also

- [GetBaseWeaponDamageType](GetBaseWeaponDamageType.md)
- [IsWeapon](IsWeapon.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsRangedWeapon)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsRangedWeapon)
- [Source](https://docs.baldursgate3.game/index.php?title=IsRangedWeapon)
