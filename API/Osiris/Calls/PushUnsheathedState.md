### Description

Sets a character to a specific unsheathed state.

Parameters:

- `_Character`: The character whose state is changed
- `_EState`: The unsheathe state, from the `UNSHEATHSTATE` enum.

### Further Information

This has higher priority than repose.

### Full Definitions

`call PushUnsheathedState((CHARACTER)_Character, (UNSHEATHSTATE)_EState)`

### Example(s)

```
IF
CharacterReservedUserIDChanged(_Character, _OldUser, _NewUser)
AND
DB_Camp_ForceSheathedWeaponsCharacter_Controlled(_Character, _OldUser)
AND
IsControlled(_Character, 0)
THEN
NOT DB_Camp_ForceSheathedWeaponsCharacter_Controlled(_Character, _OldUser);
PushUnsheathedState(_Character, UNSHEATHSTATE.Sheathed);
```

### See Also

- [PopUnsheathedState](PopUnsheathedState.md)
- [SetWeaponUnsheathed](SetWeaponUnsheathed.md)
- [IsWeaponUnsheathed](../Queries/IsWeaponUnsheathed.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+PushUnsheathedState)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=PushUnsheathedState)
- [Source](https://docs.baldursgate3.game/index.php?title=PushUnsheathedState)
