### Full Definitions

`khonsu function TargetRadiusGreaterThan(threshold)`

```lua
function TargetRadiusGreaterThan(threshold)
	local result = context.SpellModificationDescription.TargetRadius > threshold
	return ConditionResult(result)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
