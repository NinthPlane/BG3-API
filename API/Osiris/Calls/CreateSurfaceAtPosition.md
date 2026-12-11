### Description

Creates a circular surface of type `_SurfaceType`, with a radius of `_Radius` meters and a lifetime of `_Lifetime` seconds, centered at a point with the coordinates of `_X`, `_Y`, and `_Z.`

The `_Source` acts as the cause of the created surface. (Optional to use, refer to the full definitions)

### Further Information

- The `_Lifetime` perimeter can be set to -1.0 to make the surface permanent.
- Although similar, `CreateSurfaceAtPosition` will create a surface symmetrically in a circle while [CreatePuddle](CreatePuddle.md) creates a surface in semi-randomized directions.
- Similar to [CreateSurface](CreateSurface.md) but takes in coordinates rather than an object to determine the point of creation of the surface.
- The `_Y` parameter isn't actually used because the surface is created on the AI grid anyway.

### Full Definitions

`call CreateSurfaceAtPosition((REAL)_X, (REAL)_Y, (REAL)_Z, (STRING)_SurfaceType, (REAL)_Radius, (REAL)_Lifetime, (GUIDSTRING)_Source)`

`call CreateSurfaceAtPosition((REAL)_X, (REAL)_Y, (REAL)_Z, (STRING)_SurfaceType, (REAL)_Radius, (REAL)_Lifetime)`

### Example(s)

```
IF
TimerFinished("BookDestroyed_SummonShades_Timer")
AND
DB_BookDestoyedPos(_BookX, _BookY, _BookZ)
THEN
CreateSurfaceAtPosition(_BookX, _BookY, _BookZ, "SurfaceDarknessCloud", 3.0, 3.0, NULL_00000000-0000-0000-0000-000000000000);
PROC_SummonShades(3, _BookX, _BookY, _BookZ);
```

### See Also

- [CreatePuddle](CreatePuddle.md)
- [CreateSurface](CreateSurface.md)
- [RemoveSurfaceLayer](RemoveSurfaceLayer.md)
- [RemoveSurfaceLayerAtPosition](RemoveSurfaceLayerAtPosition.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CreateSurfaceAtPosition)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CreateSurfaceAtPosition)
- [Source](https://docs.baldursgate3.game/index.php?title=CreateSurfaceAtPosition)
