### Description

Removes all summons of the character.

- `_Character`: The character whose summons need to disappear.
- `_Die`: If set to **1**, the summons will die rather than just stop existing.

### Full Definitions

`call RemoveSummons((CHARACTER)_Character, (INTEGER)_Die)`

### Example(s)

```
PROC
PROC_CRIME_Guards_ReturnHome((CHARACTER)_Guard, (REAL)_HomeX, (REAL)_HomeY, (REAL)_HomeZ, (REAL)_Dist)
AND
DB_CRIME_Guards_SpawnedGuard(_Guard, _, _)
THEN
// Code doesn't (currently) remove summons for deleted characters, so they'll stick around with an invalid owner
// if we don't remove them manually
RemoveSummons(_Guard, 0);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RemoveSummons)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RemoveSummons)
- [Source](https://docs.baldursgate3.game/index.php?title=RemoveSummons)
