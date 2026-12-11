### Full Definitions

`khonsu function HasNotPrecisionAttack()`

```lua
function HasNotPrecisionAttack()
    local result = ~HasStatus('PRECISION_ATTACK')
    return ConditionResult(result.Result, {ConditionError("HasPrecisionAttack")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
