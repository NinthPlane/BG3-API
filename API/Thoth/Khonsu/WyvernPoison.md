### Full Definitions

`khonsu function WyvernPoison(entity)`

```lua
function WyvernPoison(entity)
    hasPoison = HasStatus('POISON_WYVERN', entity)
    if (hasPoison.Result) then
        st = ~SavingThrow(Ability.Constitution,15)
        return ConditionResult(st.Result,{},{},st.Chance)
    end
    return ConditionResult(false)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
