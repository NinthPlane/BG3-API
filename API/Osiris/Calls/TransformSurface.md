### Description

Subject the surface in the `_TransformLayer` at the location of the `_Source` to `_TransformType`, out to a distance of `_Radius` meters where applicable. The lifetime and owner of the resulting surface are given by `_Lifetime` and `_Owner`.

### Further Information

- `_TransformType` are defined in the **Surface Change** sheet under **Enumerations** that can be accessed in the **Stats Editor**. Examples are:
  - “Ignite” - Ignites oil, poison.
  - “Douse” - Douses fire.
  - “Electrify” - Electrifies water and blood
  - “Deelectrify” - Removes electricity from water and blood
  - “Freeze” - Freezes water and blood.
  - “Melt” - Melts frozen water and blood.
  - “Vaporize” - Turns a ground-layer surface into a cloud.
  - “Condense” - Turns a cloud into a ground-layer surface.
- `_TransformLayer` must be one of the following:
  - “Ground” - the transform affects surfaces on the ground.
  - “Cloud” - the transform affects clouds.

### Full Definitions

`call TransformSurface((GUIDSTRING)_Target, (STRING)_TransformType, (STRING)_TransformLayer, (REAL)_Radius, (REAL)_Lifetime, (GUIDSTRING)_Owner)`

### Example(s)

```
TransformSurface(_VoloFate_ExecutionCart, "Ignite", "Ground", 10.0, 30.0, NULL_00000000-0000-0000-0000-000000000000);
```

### See Also

- [GetSurfaceSize](../Queries/GetSurfaceSize.md)
- [CreatePuddle](CreatePuddle.md)
- [CreateSurface](CreateSurface.md)
- [CreateSurfaceAtPosition](CreateSurfaceAtPosition.md)
- [DrawSurfaceOnPath](../Queries/DrawSurfaceOnPath.md)
- [GetSurfaceCloudAt](../Queries/GetSurfaceCloudAt.md)
- [GetSurfaceCloudOwnerAt](../Queries/GetSurfaceCloudOwnerAt.md)
- [GetSurfaceGroundAt](../Queries/GetSurfaceGroundAt.md)
- [GetSurfaceGroundOwnerAt](../Queries/GetSurfaceGroundOwnerAt.md)
- [GetSurfaceNameByTypeIndex](../Queries/GetSurfaceNameByTypeIndex.md)
- [GetSurfaceTurns](../Queries/GetSurfaceTurns.md)
- [GetSurfaceTypeIndex](../Queries/GetSurfaceTypeIndex.md)
- [StopDrawSurfaceOnPath](StopDrawSurfaceOnPath.md)
- [TransformSurfaceAtPosition](TransformSurfaceAtPosition.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TransformSurface)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TransformSurface)
- [Source](https://docs.baldursgate3.game/index.php?title=TransformSurface)
