### Full Definitions

`khonsu function FeatRequirementAbilityGreaterEqual(ability, value)`

```lua
function FeatRequirementAbilityGreaterEqual(ability, value)
	if ability == "Strength" then
		return ConditionResult(context.Source.Strength >= value)
	elseif ability == "Dexterity" then
		return ConditionResult(context.Source.Dexterity >= value)
	elseif ability == "Constitution" then
		return ConditionResult(context.Source.Constitution >= value)
	elseif ability == "Intelligence" then
		return ConditionResult(context.Source.Intelligence >= value)
	elseif ability == "Wisdom" then
		return ConditionResult(context.Source.Wisdom >= value)
	elseif ability == "Charisma" then
		return ConditionResult(context.Source.Charisma >= value)
	else
		return ConditionResult(false)
	end
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
