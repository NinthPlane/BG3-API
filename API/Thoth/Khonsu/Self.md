### Full Definitions

`khonsu function Self(entity, entity2)`

```lua
function Self(entity, entity2)
    local entity = entity or context.Source
    local entity2 = entity2 or context.Target
	return ConditionResult(entity.IsValid and entity == entity2, {ConditionError("IsNotSelf")}, {ConditionError("IsSelf")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
