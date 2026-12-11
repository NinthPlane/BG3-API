### Full Definitions

`khonsu function IsOffHandSlotEmpty(entity, rangedSlot)`

```lua
function IsOffHandSlotEmpty(entity, rangedSlot)
    local entity = entity or context.Source
    local checkRangedSlot = rangedSlot or false
    local result = false

    if checkRangedSlot then
        result = not (GetItemInEquipmentSlot(EquipmentSlot.RangedOffHand, entity).IsValid)
    else
        result = not (GetItemInEquipmentSlot(EquipmentSlot.MeleeOffHand, entity).IsValid)
    end
    return ConditionResult(result)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
