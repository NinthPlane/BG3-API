### Full Definitions

`khonsu function NoInstrumentEquipped(entity)`

```lua
function NoInstrumentEquipped(entity)
    local entity = entity or context.Source
    if (GetItemInEquipmentSlot(EquipmentSlot.MusicalInstrument, entity).IsValid) then
        return ConditionResult(false)
    end

    return ConditionResult(true)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
