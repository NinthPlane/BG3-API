### Description

Subject any surfaces in the surface layer `_TransformLayer` at the `_X`, `_Y`, `_Z` coordinates to `_TransformType`, out to a distance of `_Radius` meters where applicable. The lifetime and owner of the resulting surface are given by `_Lifetime` and `_Owner`.

### Further Information

`_TransformType` can be one of the following strings:

- "Ignite"
- "Douse"
- "Electrify"
- "Deelectrify"
- "Freeze"
- "Melt"
- "Vaporize"
- "Condense"
- "DestroyWater"
- "Clear"
- "Daylight"
- "TurnHellfire"
- "UnturnHellfire"
- "DestroyBlood"
- "SuperHeat"
- "Bloodify"

`_TransformLayer` should either be “Ground“ or “Cloud“ or “All“ for whether this is a surface on the ground or a cloud surface floating over the ground layer.

### Full Definitions

`call TransformSurfaceAtPosition((REAL)_X, (REAL)_Y, (REAL)_Z, (STRING)_TransformType, (STRING)_TransformLayer, (REAL)_Radius, (REAL)_Lifetime, (GUIDSTRING)_Owner)`

### Example(s)

```
PROC
PROC_SpontaneousCombustion((CHARACTER)_Character)
AND
GetPosition(_Character,_X,_Y,_Z)
THEN
TransformSurfaceAtPosition(_X,_Y,_Z,"Ignite","Ground",4.0,-1.0,_Character);
```

### See Also

- [TransformSurface](TransformSurface.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TransformSurfaceAtPosition)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TransformSurfaceAtPosition)
- [Source](https://docs.baldursgate3.game/index.php?title=TransformSurfaceAtPosition)
