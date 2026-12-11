### Description

Creates a circular surface of type `_SurfaceType`, with a radius of `_Radius` meters and a lifetime of `_Lifetime` seconds, around the `_Target`.

The `_Source` acts as the cause of the created surface. (Optional to use, refer to the full definitions)

### Further Information

- The `_Lifetime` perimeter can be set to -1.0 to make the surface permanent.
- Although similar, `CreateSurface` will create a surface symmetrically in a circle while [CreatePuddle](CreatePuddle.md) creates a surface in semi-randomized directions.

### Full Definitions

`call CreateSurface((GUIDSTRING)_Target, (STRING)_SurfaceType, (REAL)_Radius, (REAL)_Lifetime, (GUIDSTRING)_Source)`

`call CreateSurface((GUIDSTRING)_Target, (STRING)_SurfaceType, (REAL)_Radius, (REAL)_Lifetime)`

### Example(s)

```
IF
AttackedBy(_Body, (CHARACTER)_, _, _, _, _, _)
AND
DB_UndercityRuins_HangingBodies(_Body)
THEN
CreateSurface(_UndercityRuins_BloodTrigger, "SurfaceBlood", 2.0, -1.0, _Body);
```

### See Also

- [CreatePuddle](CreatePuddle.md)
- [RemoveSurfaceLayer](RemoveSurfaceLayer.md)
- [CreateSurfaceAtPosition](CreateSurfaceAtPosition.md)
- [RemoveSurfaceLayerAtPosition](RemoveSurfaceLayerAtPosition.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CreateSurface)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CreateSurface)
- [Source](https://docs.baldursgate3.game/index.php?title=CreateSurface)
