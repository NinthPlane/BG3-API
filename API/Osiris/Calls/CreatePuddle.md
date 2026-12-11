### Description

Creates a permanent surface of type `_SurfaceType`, which will grow, in a random fashion, to a random final size between `_CellAmountMin` and `_CellAmountMax` (in AI grid tiles), by adding a random amount of tiles between `_GrowAmountMin` and `_GrowAmountMax` every `_GrowTime` seconds around the `_Target`.

### Further Information

Although similar, [CreateSurface](CreateSurface.md) will create a surface symmetrically in a circle while `CreatePuddle` creates a surface in semi-randomized directions.

### Full Definitions

`call CreatePuddle((GUIDSTRING)_Target, (STRING)_SurfaceType, (INTEGER)_CellAmountMin, (INTEGER)_CellAmountMax, (INTEGER)_GrowAmountMin, (INTEGER)_GrowAmountMax, (REAL)_GrowTime)`

### Example(s)

```
PROC
PROC_CAMP_GoblinHuntCelebration_SetupRaiders()
AND
DB_CAMP_GoblinHuntCelebration_DeadTieflingPos(_Tiefling, _Pos)
THEN
SetOnStage(_Tiefling, 1);
CreatePuddle(_Tiefling, "SurfaceBlood", 10, 15, 10,20, 1.0);
```

### See Also

- [CreateSurface](CreateSurface.md)
- [RemoveSurfaceLayer](RemoveSurfaceLayer.md)
- [CreateSurfaceAtPosition](CreateSurfaceAtPosition.md)
- [RemoveSurfaceLayerAtPosition](RemoveSurfaceLayerAtPosition.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CreatePuddle)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CreatePuddle)
- [Source](https://docs.baldursgate3.game/index.php?title=CreatePuddle)
