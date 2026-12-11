### Description

Clears the unsheathed state set from Osiris.

Parameters:

- `_Character`**:** The character whose state is set.

### Full Definitions

`call PopUnsheathedState((CHARACTER)_Character)`

### Example(s)

```
IF
TeleportedFromCamp(_Character)
AND
DB_Camp_ForceSheathedWeaponsCharacter(_Character)
THEN
PopUnsheathedState(_Character);
NOT DB_Camp_ForceSheathedWeaponsCharacter(_Character);
```

### See Also

- [PushUnsheathedState](PushUnsheathedState.md)
- [SetWeaponUnsheathed](SetWeaponUnsheathed.md)
- [IsWeaponUnsheathed](../Queries/IsWeaponUnsheathed.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+PopUnsheathedState)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=PopUnsheathedState)
- [Source](https://docs.baldursgate3.game/index.php?title=PopUnsheathedState)
