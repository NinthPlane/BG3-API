### Description

An event thrown when you successfully respecced your character (Changed your character’s skills/abilities).

Parameters:

- `_Character` the character whose Respec was completed.

### Full Definitions

`event RespecCompleted((CHARACTER)_Character)`

### Example(s)

```
IF
RespecCompleted((CHARACTER)_Character)
THEN
Die(_Character, DEATHTYPE.Explode, _Character, 1, 1, 1.0);
```

### See Also

- [RequestRespec](../Calls/RequestRespec.md)
- [RespecCancelled](RespecCancelled.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RespecCompleted)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RespecCompleted)
- [Source](https://docs.baldursgate3.game/index.php?title=RespecCompleted)
