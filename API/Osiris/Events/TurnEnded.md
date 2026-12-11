### Description

Thrown when `_Object` is in combat and its turn has ended.

### Full Definitions

`event TurnEnded((GUIDSTRING)_Object)`

### Example(s)

```
IF
TurnEnded((CHARACTER)_Character)
AND
DB_ADOnTurn((CHARACTER)_Character)
THEN
RealtimeObjectTimerCancel(_Character, "RapidMindMeld");
NOT DB_ADOnTurn((CHARACTER)_Character);
```

### See Also

- [TurnStarted](TurnStarted.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TurnEnded)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TurnEnded)
- [Source](https://docs.baldursgate3.game/index.php?title=TurnEnded)
