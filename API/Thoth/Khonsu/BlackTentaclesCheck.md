### Full Definitions

`khonsu function BlackTentaclesCheck(entity)`

```lua
function BlackTentaclesCheck(entity)
    local entity = entity or context.Target
    local res = ~HasStatus('BLACK_TENTACLES')
    if res.Result then
        st = ~SavingThrow(Ability.Strength,SourceSpellDC(12))
        return ConditionResult(st.Result,{},{},st.Chance)
    end
    return ConditionResult(true)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
