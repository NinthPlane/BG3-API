### Full Definitions

`khonsu function NumberOfTargetsGreaterThan(threshold)`

```lua
function NumberOfTargetsGreaterThan(threshold)
	local result = context.SpellModificationDescription.NumberOfTargets > threshold
	return ConditionResult(result)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
