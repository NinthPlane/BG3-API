### Full Definitions

`khonsu function CanAttack(entity)`

```lua
function CanAttack(entity)
    local entity = entity or context.Target
    local result = HasActionResource('ActionPoint', 1, 0, false, false, entity)
    return ConditionResult(result.Result,{ConditionError("IsCanNotAttack")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
