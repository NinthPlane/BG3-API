### Full Definitions

`khonsu function IsInElectrifiedSurface(entity)`

```lua
function IsInElectrifiedSurface(entity)
    local entity = entity or context.Target
    return InSurface('SurfaceBloodElectrified', entity)
    | InSurface('SurfaceDaggersCloudElectrified', entity)
    | InSurface('SurfaceWaterCloudElectrified', entity)
    | InSurface('SurfaceWaterElectrified', entity)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
