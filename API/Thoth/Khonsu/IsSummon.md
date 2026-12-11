### Full Definitions

`khonsu function IsSummon(entity)`

```lua
function IsSummon(entity)
    entity = entity or context.Source
    result = Tagged('SUMMON',entity)
    return ConditionResult(result.Result,{ConditionError("IsNotSummon")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
