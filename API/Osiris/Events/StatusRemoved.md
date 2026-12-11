### Description

Thrown when `_Status` is removed from `_Object`.

### Full Definitions

`event StatusRemoved((GUIDSTRING)_Object, (STRING)_Status, (GUIDSTRING)_Causee, (INTEGER)_ApplyStoryActionID)`

### Example(s)

```
IF
StatusRemoved(_Hireling, "HIRELING_DISAPPEAR", _, _)
THEN
SetOnStage(_Hireling, 0);
```

### See Also

- [StatusApplied](StatusApplied.md)
- [StatusAttempt](StatusAttempt.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StatusRemoved)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=StatusRemoved)
- [Source](https://docs.baldursgate3.game/index.php?title=StatusRemoved)
