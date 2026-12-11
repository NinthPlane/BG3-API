### Description

This event is thrown when the platform `_Object` specified in the parameter has any of its current movement stopped before it can finish.

The specific movement can be set by filling in the `_EventId` parameter.

### Full Definitions

`event PlatformMovementCanceled((GUIDSTRING)_Object, (STRING)_EventId)`

### Example(s)

```
IF
PlatformMovementCanceled(_Disc, _EventID)
AND
DB_SHA_Disc_Moving(_StartingPos)
THEN
DebugText(_Disc, _EventID);
NOT DB_SHA_Disc_Moving(_StartingPos);
```

### See Also

- [PlatformMoveTo](../Calls/PlatformMoveTo.md)
- [PlatformMoveOnSpline](../Calls/PlatformMoveOnSpline.md)
- [PlatformMovementFinished](PlatformMovementFinished.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+PlatformMovementCanceled)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=PlatformMovementCanceled)
- [Source](https://docs.baldursgate3.game/index.php?title=PlatformMovementCanceled)
