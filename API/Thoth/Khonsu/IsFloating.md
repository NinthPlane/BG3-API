### Full Definitions

`khonsu function IsFloating(entity)`

```lua
function IsFloating(entity)
    entity = entity or context.Target
    result = HasAttribute('Floating', entity) or HasAttribute('FloatingWhileMoving' , entity)
    return ConditionResult(result.Result, {ConditionError("IsNotFloating")}, {ConditionError("IsFloating")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
