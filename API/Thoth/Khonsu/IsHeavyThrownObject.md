### Full Definitions

`khonsu function IsHeavyThrownObject(entity, checkStacks)`

```lua
function IsHeavyThrownObject(entity, checkStacks)
    entity = entity or context.Target
    return ~HasWeaponProperty(WeaponProperties.Thrown,entity) & HasLiftingWeightGreaterThan(50000,entity,checkStacks)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
