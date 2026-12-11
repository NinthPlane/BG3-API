### Description

Thrown for each user when iterating them.

### Full Definitions

`event UserEvent((INTEGER)_UserID, (STRING)_UserEvent)`

### Example(s)

```
IF
UserEvent(_UserID, "SafeRomance_Check")
AND
UserGetSafeRomanceOption(_UserID, _State)
THEN
PROC_SafeRomance_UpdateState(_UserID, _State);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+UserEvent)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=UserEvent)
- [Source](https://docs.baldursgate3.game/index.php?title=UserEvent)
