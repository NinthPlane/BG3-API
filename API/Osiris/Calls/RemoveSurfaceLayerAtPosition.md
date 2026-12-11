### Description

Removes ground or cloud surface specified by `_SurfaceLayer` at a set radius of `_Radius` at a target position of the inputted `_X`, `_Y`, `_Z` coordinates.

### Further Information

- `_SurfaceLayer`: "Ground" or "Cloud"
- `_Radius`: Radius size in meters for cleanup.
- Works pretty much like [RemoveSurfaceLayer](RemoveSurfaceLayer.md) except it takes specific coordinates for the position rather than an entity.

### Full Definitions

`call RemoveSurfaceLayerAtPosition((REAL)_X, (REAL)_Y, (REAL)_Z, (STRING)_SurfaceLayer, (REAL)_Radius)`

### See Also

- [CreatePuddle](CreatePuddle.md)
- [CreateSurface](CreateSurface.md)
- [CreateSurfaceAtPosition](CreateSurfaceAtPosition.md)
- [RemoveSurfaceLayer](RemoveSurfaceLayer.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RemoveSurfaceLayerAtPosition)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RemoveSurfaceLayerAtPosition)
- [Source](https://docs.baldursgate3.game/index.php?title=RemoveSurfaceLayerAtPosition)
