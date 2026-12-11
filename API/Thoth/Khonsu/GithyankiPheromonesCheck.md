### Full Definitions

`khonsu function GithyankiPheromonesCheck(entity)`

```lua
function GithyankiPheromonesCheck(entity)
    local entity = entity or context.Target
    local res = ~((Tagged('GITHYANKI', entity) & ~Player()) | Tagged('REALLY_GITHYANKI', entity))
    if res.Result then
        st = ~SavingThrow(Ability.Constitution, 15)
        return ConditionResult(st.Result,{},{},st.Chance)
    end
    return ConditionResult(true)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
