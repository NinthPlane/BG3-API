### Description

Checks whether the character’s weapon is currently unsheathed.

Parameters:

- `_Character`: The character being checked.
- `_Bool`: Returns **1** if unsheathed, **0** otherwise.

### Full Definitions

`query IsWeaponUnsheathed((CHARACTER)_Character, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_CRIME_StoreWeaponUnsheathed((CHARACTER)_Npc, (INTEGER)_CrimeID)
AND
NOT DB_WeaponUnsheathedState(_Npc, _CrimeID, _)
AND
IsWeaponUnsheathed(_Npc, _FightMode)
THEN
DB_WeaponUnsheathedState(_Npc, _CrimeID, _FightMode);
```

### See Also

- [PopUnsheathedState](../Calls/PopUnsheathedState.md)
- [PushUnsheathedState](../Calls/PushUnsheathedState.md)
- [SetWeaponUnsheathed](../Calls/SetWeaponUnsheathed.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsWeaponUnsheathed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsWeaponUnsheathed)
- [Source](https://docs.baldursgate3.game/index.php?title=IsWeaponUnsheathed)
