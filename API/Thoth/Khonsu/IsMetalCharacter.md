### Full Definitions

`khonsu function IsMetalCharacter(entity)`

```lua
function IsMetalCharacter(entity)
    entity = entity or context.Target
    result = Character(entity) & Tagged('METAL', entity)
    return ConditionResult(result.Result)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
