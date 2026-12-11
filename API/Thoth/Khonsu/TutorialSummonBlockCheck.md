### Full Definitions

`khonsu function TutorialSummonBlockCheck()`

```lua
function TutorialSummonBlockCheck()
	return ConditionResult(not HasStatus('TUT_SUMMON_BLOCK').Result, {ConditionError("SummonBlockCheck")}, {ConditionError("SummonBlockCheck")} )
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
