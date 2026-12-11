### Description

Sets character’s weapon the sheathed or unsheathed.

Parameters:

- `_Character`: The character who should sheathe or unsheathe their weapon
- `_Enabled`: **1** for unsheathed and **0** for sheathed.
- `_Immediately`: if **1**, skips the unsheathe animation

### Full Definitions

`call SetWeaponUnsheathed((CHARACTER)_Character, (INTEGER)_Enabled, (INTEGER)_Immediately)`

### Example(s)

```
PROC
PROC_CRE_BattleStations()
AND
DB_CRE_BattleStations(_Gith, _)
THEN
SetWeaponUnsheathed(_Gith, 1, 0);
```

### See Also

- [PushUnsheathedState](PushUnsheathedState.md)
- [PopUnsheathedState](PopUnsheathedState.md)
- [IsWeaponUnsheathed](../Queries/IsWeaponUnsheathed.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetWeaponUnsheathed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetWeaponUnsheathed)
- [Source](https://docs.baldursgate3.game/index.php?title=SetWeaponUnsheathed)
