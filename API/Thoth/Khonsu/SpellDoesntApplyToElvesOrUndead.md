### Full Definitions

`khonsu function SpellDoesntApplyToElvesOrUndead(ability, dc, result)`

```lua
function SpellDoesntApplyToElvesOrUndead(ability, dc, result)
    result = result or false
    raceElfOrUndead = (~Player() & (Tagged('ELF') | Tagged('DROWELF'))) | (Player() & (Tagged('REALLY_ELF') | Tagged('REALLY_DROWELF'))) | Tagged('UNDEAD')
    if not raceElfOrUndead.Result then
        st = ~SavingThrow(ability, dc)
        return ConditionResult(st.Result,{},{},st.Chance)
    end
    return ConditionResult(result)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
