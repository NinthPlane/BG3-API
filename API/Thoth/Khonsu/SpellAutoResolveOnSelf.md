### Full Definitions

`khonsu function SpellAutoResolveOnSelf(ability, dc, result)`

```lua
function SpellAutoResolveOnSelf(ability, dc, result)
    result = result or false
    self = Self()
    if not self.Result then
        st = ~SavingThrow(ability, dc)
        return ConditionResult(st.Result,{},{},st.Chance)
    end
    return ConditionResult(result)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
