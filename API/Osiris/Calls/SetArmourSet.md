### Description

Changes the current armor set of character `_Character` to `_ArmorSet` armor.

### Full Definitions

`call SetArmourSet((CHARACTER)_Character, (ARMOURSET)_ArmorSet)`

### Example(s)

```
PROC
PROC_SetArmourSet((CHARACTER)_Player, (ARMOURSET)_ArmourSet)
AND
QRY_GetArmourSet(_Player)
AND
DB_QRYRTN_GetArmourSet(_CurrentArmourSet)
AND
_ArmourSet != _CurrentArmourSet
THEN
SetArmourSet(_Player, _ArmourSet);
DB_CachedArmourSet(_Player, _ArmourSet);
```

### See Also

- [GetArmourSet](../Queries/GetArmourSet.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetArmourSet)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetArmourSet)
- [Source](https://docs.baldursgate3.game/index.php?title=SetArmourSet)
