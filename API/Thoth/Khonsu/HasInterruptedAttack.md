### Full Definitions

`khonsu function HasInterruptedAttack()`

```lua
function HasInterruptedAttack()
	return ConditionResult(context.InterruptedRoll.RollType == ConditionRollType.ConditionAttack)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
