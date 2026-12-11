### Full Definitions

`khonsu function BecomePaladinHagControlled()`

```lua
function BecomePaladinHagControlled()
	local entity = entity or context.Source
	local qualifies = (~Tagged('PALADIN', entity) | HasAnyStatus({'HAG_MASK_CONTROLLED','HAG_MASK_CONTROLLED_PALADIN','DOWNED'}, {}, {}, entity))
    if qualifies.Result then
	   return ConditionResult(false)
    end
	local result = ~SavingThrow(Ability.Wisdom, 13)
    return ConditionResult(result.Result)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
