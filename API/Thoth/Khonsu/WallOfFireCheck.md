### Full Definitions

`khonsu function WallOfFireCheck(ability, dc, result)`

```lua
function WallOfFireCheck(ability, dc, result)
    result = result or false
    hasStatus =  HasStatus('WALLOFFIRE_DAMAGE_RECEIVED') | HasStatus('WALLOFFIRE_DAMAGE_RECEIVED_5') | HasStatus('WALLOFFIRE_DAMAGE_RECEIVED_6')
    if not hasStatus.Result then
        st = ~SavingThrow(ability, dc)
        return ConditionResult(st.Result,{},{},st.Chance)
    end
    return ConditionResult(result)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
