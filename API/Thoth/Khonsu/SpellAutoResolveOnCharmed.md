### Full Definitions

`khonsu function SpellAutoResolveOnCharmed(ability, dc, result)`

```lua
function SpellAutoResolveOnCharmed(ability, dc, result)
    local result = result or false
    local charmed = HasStatus('SG_Charmed')
    if not charmed.Result then
        local st = ~SavingThrow(ability, dc)
        return ConditionResult(st.Result,{},{},st.Chance)
    end
    return ConditionResult(result)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
