### Full Definitions

`khonsu function HasThrownWeaponInInventory(target)`

```lua
function HasThrownWeaponInInventory(target)
    local entity = entity or context.Target
    local items = GetItemsInInventory(target)
    if items ~= nil then
        for _, entity in ipairs(items.Items) do
            if HasWeaponProperty(WeaponProperties.Thrown, entity).Result then
                return ConditionResult(true)
            end
        end
    end

    return ConditionResult(false)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
