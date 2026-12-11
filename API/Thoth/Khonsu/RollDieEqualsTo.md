### Full Definitions

`khonsu function RollDieEqualsTo(diceType, number)`

```lua
function RollDieEqualsTo(diceType, number)
	if Roll(1, diceType, 0) == number then
		return ConditionResult(true)
	end
	return ConditionResult(false)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
