### Description

Draws a continuous line of width `_Radius` of surface type `_SurfaceType` behind the `_FollowObject` as it moves, with lifetime `_LifeTime`. The `_OwnerObject` parameter can be used to set the owner of this surface.

### Further Information

This query currently does not work correctly if \_Radius is >= 2.0

The `_LifeTime` only starts ticking after [StopDrawSurfaceOnPath](../Calls/StopDrawSurfaceOnPath.md) has been called for the `_SurfaceActionHandle`. It can be ***-1.0*** to make the surface permanent.

### Full Definitions

`query DrawSurfaceOnPath((GUIDSTRING)_OwnerObject, (GUIDSTRING)_FollowObject, (STRING)_SurfaceType, (REAL)_Radius, (REAL)_LifeTime, [out](INTEGER64)_SurfaceActionHandle)`

### Example(s)

```
IF
EntityEvent(_ThayanOrb, "FOR_ThayanCellar_OrbEmerged")
AND
DrawSurfaceOnPath(_ThayanOrb, _FOR_ThayanOrb, "SurfaceFire", 0.5, 30.0, _Handle)
THEN
DB_FOR_ThayanCellar_SurfaceHandle(_Handle);
ApplyStatus(_ThayanOrb, "FOR_THAYANCELLAR_TRAPFUEL", 60.0, 1, NULL_00000000-0000-0000-0000-000000000000);
```

### See Also

- [GetSurfaceGroundAt](GetSurfaceGroundAt.md)
- [GetSurfaceGroundOwnerAt](GetSurfaceGroundOwnerAt.md)
- [GetSurfaceNameByTypeIndex](GetSurfaceNameByTypeIndex.md)
- [GetSurfaceSize](GetSurfaceSize.md)
- [GetSurfaceTurns](GetSurfaceTurns.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DrawSurfaceOnPath)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DrawSurfaceOnPath)
- [Source](https://docs.baldursgate3.game/index.php?title=DrawSurfaceOnPath)
