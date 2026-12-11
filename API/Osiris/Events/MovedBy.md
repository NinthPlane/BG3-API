### Description

An event sent when an entity is moved by a character, returning what was moved and the character that moved them

Parameters:

- `_MovedEntity` - The GUIDString of something that was moved
- `_Character` - The character that moved the entity

### Full Definitions

`event MovedBy((GUIDSTRING)_MovedEntity, (CHARACTER)_Character)`

### Example(s)

```
IF
MovedBy((CHARACTER)_Skeleton, _Char)
AND
DB_UndeadGuardian(_Skeleton)
AND
DB_CanBeResurrected(_Skeleton)
THEN
PROC_ResurrectSkeletonsNoCinematic(_Char);
```

### See Also

- [PreMovedBy](PreMovedBy.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+MovedBy)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=MovedBy)
- [Source](https://docs.baldursgate3.game/index.php?title=MovedBy)
