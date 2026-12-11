### Full Definitions

`khonsu function CounterspellCheck(caster, target)`

```lua
function CounterspellCheck(caster, target)
	local isPlayer = Player(caster)
	if isPlayer.Result then
		return ConditionResult(true)
	end
	return AreInSameCombat(caster, target)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
