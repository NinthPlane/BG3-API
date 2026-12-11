### Full Definitions

`khonsu function IsLightThrownObject(entity, checkStacks)`

```lua
function IsLightThrownObject(entity, checkStacks)
    entity = entity or context.Target
    return ~HasWeaponProperty(WeaponProperties.Thrown,entity) & HasLiftingWeightGreaterThan(500,entity,checkStacks) & ~HasLiftingWeightGreaterThan(10000,entity,checkStacks)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
