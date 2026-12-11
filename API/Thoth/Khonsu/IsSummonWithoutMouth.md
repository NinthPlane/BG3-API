### Full Definitions

`khonsu function IsSummonWithoutMouth(entity)`

```lua
function IsSummonWithoutMouth(entity)
    entity = entity or context.Source
    result = Tagged('SUMMONWITHOUTMOUTH',entity)
    return ConditionResult(result.Result,{ConditionError("IsNotSummonWithMouth")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
