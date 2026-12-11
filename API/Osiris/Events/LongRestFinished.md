### Description

Event triggered when finishing a **long rest** and waking up in the morning.

### Full Definitions

`event LongRestFinished()`

### Example(s)

```
IF
LongRestFinished()
AND
DB_Camp_LongRest_SupplySpent((GUIDSTRING)_Template)
THEN
NOT DB_Camp_LongRest_SupplySpent((GUIDSTRING)_Template);
```

### See Also

- [RequestLongRest](../Calls/RequestLongRest.md)
- [LongRestCancelled](LongRestCancelled.md)
- [LongRestStarted](LongRestStarted.md)
- [LongRestStartFailed](LongRestStartFailed.md)
- [UserCharacterLongRested](UserCharacterLongRested.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+LongRestFinished)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=LongRestFinished)
- [Source](https://docs.baldursgate3.game/index.php?title=LongRestFinished)
