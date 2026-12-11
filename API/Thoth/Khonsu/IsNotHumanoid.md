### Full Definitions

`khonsu function IsNotHumanoid(entity)`

```lua
function IsNotHumanoid(entity)
    entity = entity or context.Source
    result = ~Tagged('HUMANOID',entity)
    return ConditionResult(result.Result,{ConditionError("IsHumanoid")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
