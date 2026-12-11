### Description

Thrown when `_Flag` is cleared from `_Speaker` in a `_DialogInstance`.

### Full Definitions

`event FlagCleared((FLAG)_Flag, (GUIDSTRING)_Speaker, (INTEGER)_DialogInstance)`

### Example(s)

```
IF
FlagCleared(_MintharaFate_Event_EnteredForbiddenArea, _, _)
AND
DB_MOO_MintharaFate_WaitingPos(_Trigger, _WaitingPos)
THEN
NOT DB_MOO_MintharaFate_WaitingPos(_Trigger, _WaitingPos);
PROC_CharacterMoveTo(_GOB_DrowCommander, _WaitingPos, "Walk", "");
```

### See Also

- [GetFlag](../Queries/GetFlag.md)
- [FlagSet](FlagSet.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+FlagCleared)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=FlagCleared)
- [Source](https://docs.baldursgate3.game/index.php?title=FlagCleared)
