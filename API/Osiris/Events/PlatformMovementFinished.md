### Description

This event is thrown when the platform `_Object` specified in the parameter finishes any of its current movement.

The specific movement can be set by filling in the `_EventId` parameter.

### Full Definitions

`event PlatformMovementFinished((GUIDSTRING)_Object, (STRING)_EventId)`

### Example(s)

```
IF
PlatformMovementFinished(_AdamantineForge, _)
AND
DB_UND_AdamantineForge_Debug_PlatformDown(1)
AND
GetPosition(_AdamantineForge_AnvilDown, _X, _Y, _Z)
THEN
DB_UND_AdamantineForge_AnvilDown(1);
NOT DB_UND_AdamantineForge_LavaCreated(1);
NOT DB_UND_AdamantineForge_Debug_PlatformDown(1);
PlatformMoveTo(_AdamantineForgeAnvil, _X, _Y, _Z, 10.0, "", 0);
```

### See Also

- [PlatformMoveTo](../Calls/PlatformMoveTo.md)
- [PlatformMoveOnSpline](../Calls/PlatformMoveOnSpline.md)
- [PlatformMovementCanceled](PlatformMovementCanceled.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+PlatformMovementFinished)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=PlatformMovementFinished)
- [Source](https://docs.baldursgate3.game/index.php?title=PlatformMovementFinished)
