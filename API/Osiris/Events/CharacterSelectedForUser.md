### Description

A player with `_UserID` has created their `_Character` in the character creator.

### Full Definitions

`event CharacterSelectedForUser((CHARACTER)_Character, (INTEGER)_UserID)`

### Example(s)

```
IF
CharacterSelectedForUser(_Char, _UserID)
THEN
NOT DB_DoNotFace(_Char);
SetTag(_Char, (TAG)_AVATAR);
DB_Players(_Char);
PROC_CheckPartyFull();
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterSelectedForUser)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterSelectedForUser)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterSelectedForUser)
