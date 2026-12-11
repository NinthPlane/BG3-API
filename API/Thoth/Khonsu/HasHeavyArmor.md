### Full Definitions

`khonsu function HasHeavyArmor(entity)`

```lua
function HasHeavyArmor(entity)
    entity = entity or context.Target
    local armor = GetActiveArmor(entity)
    local hasHeavyArmor = armor.ArmorType == ArmorType.RingMail or armor.ArmorType == ArmorType.ChainMail or armor.ArmorType == ArmorType.Splint or armor.ArmorType == ArmorType.Plate
    return ConditionResult(hasHeavyArmor)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
