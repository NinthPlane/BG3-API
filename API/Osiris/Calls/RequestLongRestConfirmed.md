### Description

Confirms to code to proceed with the long rest after `RequestLongRest` has been called and returns `LongRestStarted()`.

### Full Definitions

`call RequestLongRestConfirmed()`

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

- [RequestLongRest](RequestLongRest.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RequestLongRestConfirmed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RequestLongRestConfirmed)
- [Source](https://docs.baldursgate3.game/index.php?title=RequestLongRestConfirmed)
