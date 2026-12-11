### Full Definitions

`khonsu function FearStatusSavingCheck()`

```lua
function FearStatusSavingCheck()
    local result = CanSee(context.Target,context.Source)
    if result.Result == false then
        local st = SavingThrow(Ability.Wisdom, SourceSpellDC())
        return ConditionResult(st.Result, {}, {}, st.Chance)
    end
    return ConditionResult(false)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
