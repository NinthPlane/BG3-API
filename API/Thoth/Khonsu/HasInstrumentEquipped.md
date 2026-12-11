### Full Definitions

`khonsu function HasInstrumentEquipped(entity)`

```lua
function HasInstrumentEquipped(entity)
    local entity = entity or context.Target
    local items = GetItemsInInventory(entity)
    if items ~= nil then
        for _, entity in ipairs(items.Items) do
            if IsOfProficiencyGroup('MusicalInstrument', entity).Result and IsEquipped(entity).Result then
                return ConditionResult(true)
            end
        end
    end

    return ConditionResult(false)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
