### Full Definitions

`khonsu function AbilityGreaterThan(ability, value, entity)`

```lua
function AbilityGreaterThan(ability, value, entity)
    local entity = entity or context.Target
    if ability == "Strength" then
		return ConditionResult(entity.Strength > value)
	elseif ability == "Dexterity" then
		return ConditionResult(entity.Dexterity > value)
	elseif ability == "Constitution" then
		return ConditionResult(entity.Constitution > value)
	elseif ability == "Intelligence" then
		return ConditionResult(entity.Intelligence > value)
	elseif ability == "Wisdom" then
		return ConditionResult(entity.Wisdom > value)
	elseif ability == "Charisma" then
		return ConditionResult(entity.Charisma > value)
	else
		return ConditionResult(false)
	end
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
