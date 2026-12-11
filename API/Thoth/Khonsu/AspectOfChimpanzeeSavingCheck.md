### Full Definitions

`khonsu function AspectOfChimpanzeeSavingCheck()`

```lua
function AspectOfChimpanzeeSavingCheck()
    local result = IsSupply(context.HitDescription.ThrownObject)
    if result.Result == true then
        local st = ~SavingThrow(Ability.Dexterity, (8 + context.Source.ProficiencyBonus +GetModifier(context.Source.Dexterity)))
        return ConditionResult(st.Result, {}, {}, st.Chance)
    end
    return ConditionResult(false)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
