### Description

Event is triggered after the [RequestLongRest](../Calls/RequestLongRest.md) and the long rest has failed to start.

### Full Definitions

`event LongRestStartFailed()`

### Example(s)

```
IF
LongRestStartFailed()
THEN
NOT DB_Camp_GoingToSleep(1);
```

### See Also

- [RequestLongRest](../Calls/RequestLongRest.md)
- [LongRestCancelled](LongRestCancelled.md)
- [LongRestFinished](LongRestFinished.md)
- [LongRestStarted](LongRestStarted.md)
- [UserCharacterLongRested](UserCharacterLongRested.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+LongRestStartFailed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=LongRestStartFailed)
- [Source](https://docs.baldursgate3.game/index.php?title=LongRestStartFailed)
