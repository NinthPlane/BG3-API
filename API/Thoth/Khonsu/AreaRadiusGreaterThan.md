### Full Definitions

`khonsu function AreaRadiusGreaterThan(threshold)`

```lua
function AreaRadiusGreaterThan(threshold)
	local result = GetSpellAreaRadius() > threshold
	return ConditionResult(result)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
