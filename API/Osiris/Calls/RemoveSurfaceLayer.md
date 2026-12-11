### Description

Removes ground or cloud surface specified by `_SurfaceLayer` at a set radius of `_Radius` at a target location of `_Target`.

### Further Information

- `_SurfaceLayer`: "Ground" or "Cloud"
- `_Radius`: Radius size in meters for cleanup

### Full Definitions

`call RemoveSurfaceLayer((GUIDSTRING)_Target, (STRING)_SurfaceLayer, (REAL)_Radius)`

### Example(s)

```
IF
FlagSet((FLAG)_Event_GnomesIntervent,_,_)
AND
DB_SceneGnomes(_Id,_Gnome)
AND
DB_Pos_BridgeCheckpointDialog(_Id,_Pos)
THEN
RemoveSurfaceLayer(_Pos,"Ground",5.0);
RemoveSurfaceLayer(_Pos,"Cloud",5.0);
TeleportTo(_Gnome,_Pos);
```

### See Also

- [CreatePuddle](CreatePuddle.md)
- [CreateSurface](CreateSurface.md)
- [CreateSurfaceAtPosition](CreateSurfaceAtPosition.md)
- [RemoveSurfaceLayerAtPosition](RemoveSurfaceLayerAtPosition.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RemoveSurfaceLayer)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RemoveSurfaceLayer)
- [Source](https://docs.baldursgate3.game/index.php?title=RemoveSurfaceLayer)
