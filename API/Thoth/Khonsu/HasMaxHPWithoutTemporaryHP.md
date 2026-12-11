### Full Definitions

`khonsu function HasMaxHPWithoutTemporaryHP(entity)`

```lua
function HasMaxHPWithoutTemporaryHP(entity)
    entity = entity or context.Target
    return ConditionResult(entity.HPPercentageWithoutTemporaryHP == 100)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
