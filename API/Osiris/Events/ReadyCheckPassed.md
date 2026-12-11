### Description

This even is triggered when a ready check with `_Id` that was requested passed.

### Full Definitions

`event ReadyCheckPassed((STRING)_Id)`

### Example(s)

```
IF
ReadyCheckPassed("ReadyCheck_EbonLake")
AND
DB_UND_EbonLake_RaftUsed(_Dialog, _Player)
AND
QRY_StartDialog_Fixed(_Dialog, _Player)
THEN
DB_NOOP(1);
```

### See Also

- [ReadyCheckFailed](ReadyCheckFailed.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ReadyCheckPassed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ReadyCheckPassed)
- [Source](https://docs.baldursgate3.game/index.php?title=ReadyCheckPassed)
