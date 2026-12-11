### Full Definitions

`khonsu function IsKarlach(entity)`

```lua
function IsKarlach(entity)
    local entity = entity or context.Source
    local result = Tagged('REALLY_KARLACH', entity)
    return ConditionResult(result.Result, {ConditionError("IsNotKarlach")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
