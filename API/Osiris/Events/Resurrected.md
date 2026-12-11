### Description

Use this to check if `_Character` has been resurrected.

### Full Definitions

`event Resurrected((CHARACTER)_Character)`

### Example(s)

```
IF
Resurrected(_Character)
AND
NOT DB_Players(_Character)
THEN
ClearFlag(_Flag, NULL_00000000-0000-0000-0000-000000000000, 0);
```

### See Also

- [Resurrect](../Calls/Resurrect.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Resurrected)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Resurrected)
- [Source](https://docs.baldursgate3.game/index.php?title=Resurrected)
