### Full Definitions

`khonsu function IsInInventory(target, source)`

```lua
function IsInInventory(target, source)
    local source = source or context.Source
    local items = GetItemsInInventory(source)
    if items ~= nil then
        for _, entity in ipairs(items.Items) do
            if entity == target then
                return true
            end
        end
    end

    return false
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
