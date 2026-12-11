### Full Definitions

`khonsu function IsWaterBasedSurface()`

```lua
function IsWaterBasedSurface()
    result = Surface('SurfaceWater') | Surface('SurfaceWaterElectrified') | Surface('SurfaceWaterFrozen') | Surface('SurfaceBlood') | Surface('SurfaceBloodElectrified') | Surface('SurfaceBloodFrozen') | Surface('SurfacePoison') | Surface('SurfaceAlcohol') | Surface('SurfaceBloodSilver') | Surface('SurfaceWaterCloud') | Surface('SurfaceWaterCloudElectrified') | Surface('SurfacePoisonCloud') | Surface('SurfaceFogCloud')
    return ConditionResult(result.Result, {ConditionError("IsNotWaterBasedSurface")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
