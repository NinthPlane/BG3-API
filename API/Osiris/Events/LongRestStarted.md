### Description

Event is triggered after the [RequestLongRest](../Calls/RequestLongRest.md) and has succeeded.

### Full Definitions

`event LongRestStarted()`

### Example(s)

```
IF
LongRestStarted()
AND
DB_Camp_InstantLongRest_Requested(1)
THEN
DB_Camp_RestRequestHandled(1);
NOT DB_Camp_InstantLongRest_Requested(1);
RequestLongRestConfirmed();
PROC_Camp_InstantLongRest_FinishForAllPlayers();
```

### See Also

- [RequestLongRest](../Calls/RequestLongRest.md)
- [LongRestCancelled](LongRestCancelled.md)
- [LongRestFinished](LongRestFinished.md)
- [LongRestStartFailed](LongRestStartFailed.md)
- [UserCharacterLongRested](UserCharacterLongRested.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+LongRestStarted)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=LongRestStarted)
- [Source](https://docs.baldursgate3.game/index.php?title=LongRestStarted)
