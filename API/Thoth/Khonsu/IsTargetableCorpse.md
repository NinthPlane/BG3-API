### Full Definitions

`khonsu function IsTargetableCorpse(entity)`

```lua
function IsTargetableCorpse(entity)
    entity = entity or context.Target
    result = (Dead(entity) & FreshCorpse(entity) & ~Tagged('UNDEAD',entity)) & ~Party() & ~Tagged('PLAYABLE') & ~Tagged('AVATAR') & ~Tagged('CONSTRUCT')  & ~Tagged('ELEMENTAL') & ~Tagged('PLANT') & ~Tagged('OOZE')
    return ConditionResult(result.Result, {ConditionError("IsNotTargetableCorpse")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
