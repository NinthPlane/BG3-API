### Full Definitions

`khonsu function RollDieAgainstDC(diceType, DC)`

```lua
function RollDieAgainstDC(diceType, DC)
    local roll = Roll(1, diceType, 0)

	if type(roll) == "number" then
        if roll >= DC then
		    return ConditionResult(true)
        end

    	return ConditionResult(false)
	end
    return ConditionResult(true,{},{},1)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
