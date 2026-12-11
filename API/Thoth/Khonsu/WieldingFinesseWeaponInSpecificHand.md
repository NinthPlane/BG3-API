### Full Definitions

`khonsu function WieldingFinesseWeaponInSpecificHand(entity, offHand)`

```lua
function WieldingFinesseWeaponInSpecificHand(entity, offHand)
	-- Default to Target, like cpp functions
    local entity = entity or context.Target
    local offHand = offHand or false
    local result = WieldingWeapon('Finesse', offHand, true, entity)
    return ConditionResult(result.Result,{ConditionError("FinesseMainHand_False")},{},result.Chance)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
