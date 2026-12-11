### Description

Event is triggered after [RequestLongRest](../Calls/RequestLongRest.md) and the long rest is cancelled.

### Full Definitions

`event LongRestCancelled()`

### Example(s)

```
IF
LongRestCancelled()
THEN
NOT DB_Camp_GoingToSleep(1);
```

### See Also

- [RequestLongRest](../Calls/RequestLongRest.md)
- [LongRestFinished](LongRestFinished.md)
- [LongRestStarted](LongRestStarted.md)
- [LongRestStartFailed](LongRestStartFailed.md)
- [UserCharacterLongRested](UserCharacterLongRested.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+LongRestCancelled)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=LongRestCancelled)
- [Source](https://docs.baldursgate3.game/index.php?title=LongRestCancelled)
