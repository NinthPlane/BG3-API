### Full Definitions

`khonsu function IsLastSavingThrowRollSuccess()`

```lua
function IsLastSavingThrowRollSuccess()
    local isSavingThrow = IsSavingThrow()
    if isSavingThrow then
        return IsLastConditionRollSuccess(ConditionRollType.ConditionSavingThrow)
    end
    return ConditionResult(false)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
