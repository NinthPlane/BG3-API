### Description

Thrown when `_Status` has been applied to `_Object`.

### Full Definitions

`event StatusApplied((GUIDSTRING)_Object, (STRING)_Status, (GUIDSTRING)_Causee, (INTEGER)_StoryActionID)`

### Example(s)

```
IF
StatusApplied(_Object, "ORI_GALE_CONSUMABLE", _, _)
THEN
DB_ORI_Gale_ConsumableMarkedObject(_Object);
```

### See Also

- [StatusAttempt](StatusAttempt.md)
- [StatusRemoved](StatusRemoved.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StatusApplied)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=StatusApplied)
- [Source](https://docs.baldursgate3.game/index.php?title=StatusApplied)
