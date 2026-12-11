### Full Definitions

`khonsu function IsEquipmentSlot(expectedEquipmentSlot)`

```lua
function IsEquipmentSlot(expectedEquipmentSlot)
	local actualEquipmentSlot = GetEquipmentSlot()
	return ConditionResult(actualEquipmentSlot == expectedEquipmentSlot)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
