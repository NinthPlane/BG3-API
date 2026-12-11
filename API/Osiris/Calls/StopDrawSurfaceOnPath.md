### Description

Stops a Surface Draw Action started with [DrawSurfaceOnPath](../Queries/DrawSurfaceOnPath.md), using the identifier `_SurfaceActionHandle` returned by that query.

### Full Definitions

`call StopDrawSurfaceOnPath((INTEGER64)_SurfaceActionHandle)`

### Example(s)

```
IF
EntityEvent(_ThayanOrb, "FOR_ThayanCellar_OrbEmerged")
AND
DrawSurfaceOnPath(_ThayanOrb, _ThayanOrb, "SurfaceFire", 0.5, 30.0, _Handle)
THEN
DB_FOR_ThayanCellar_SurfaceHandle(_Handle);
ApplyStatus(_ThayanOrb, "THAYANCELLAR_TRAPFUEL", 60.0, 1, NULL_00000000-0000-0000-0000-000000000000);
PROC_FOR_ThayanCellar_OrbTrace();

IF
TimerFinished("FOR_ThayanCellar_ReturnDelay")
AND
DB_FOR_ThayanCellar_SurfaceHandle(_Handle)
THEN
NOT DB_FOR_ThayanCellar_SurfaceHandle(_Handle);
StopDrawSurfaceOnPath(_Handle);
RemoveStatus(_ThayanOrb, "THAYANCELLAR_TRAPFUEL");
ItemMoveTo(_ThayanOrb, _ThayanOrbEmerge, 1.2, 0.0, 0, "FOR_FireOrb_LeavePath", 1);
```

### See Also

- [DrawSurfaceOnPath](../Queries/DrawSurfaceOnPath.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StopDrawSurfaceOnPath)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=StopDrawSurfaceOnPath)
- [Source](https://docs.baldursgate3.game/index.php?title=StopDrawSurfaceOnPath)
