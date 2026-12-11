### Description

Returns whether or not`_Object` is a character.

### Full Definitions

`query IsCharacter((GUIDSTRING)_Object, [out](INTEGER)_Bool)`

### Example(s)

```
IF
EnteredTrigger(_Char, (TRIGGER)_SilenceTrigger)
AND
IsCharacter(_Char, 1)
AND
NOT DB_PermaDefeated(_SilentLibrary_Librarian_Item)
THEN
ApplyStatus(_Char, "LIBRARIANSILENCE_STATUS", -1.0, 1, _SilentLibrary_Librarian_Item);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsCharacter)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsCharacter)
- [Source](https://docs.baldursgate3.game/index.php?title=IsCharacter)
