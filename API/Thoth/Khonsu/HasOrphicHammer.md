### Full Definitions

`khonsu function HasOrphicHammer(entity)`

```lua
function HasOrphicHammer(entity)
  local entity = entity or context.Target
  local weaponInHand = GetItemInEquipmentSlot(EquipmentSlot.MeleeMainHand, entity)
  if (weaponInHand.IsValid) then
    return Tagged('ORPHIC_HAMMER', weaponInHand)
  end

  local items = GetItemsInInventory(entity)
  if items ~= nil then
    for _, item in ipairs(items.Items) do
      if Tagged('ORPHIC_HAMMER', item).Result then
        return ConditionResult(true)
      end
    end
  end

  return ConditionResult(false)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
