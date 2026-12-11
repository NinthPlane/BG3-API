### Description

An event thrown when you cancel out of respecced your character (Changed your character’s skills/abilities).

Parameters:

- `_Character` the character whose Respec was cancelled.

### Full Definitions

`event RespecCancelled((CHARACTER)_Character)`

### Example(s)

```
IF
RespecCancelled((CHARACTER)_Character)
THEN
Die(_Character, DEATHTYPE.Explode, _Character, 1, 1, 1.0);
```

### See Also

- [RequestRespec](../Calls/RequestRespec.md)
- [RespecCompleted](RespecCompleted.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RespecCancelled)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RespecCancelled)
- [Source](https://docs.baldursgate3.game/index.php?title=RespecCancelled)
