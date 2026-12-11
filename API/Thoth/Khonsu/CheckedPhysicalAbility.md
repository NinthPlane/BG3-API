### Full Definitions

`khonsu function CheckedPhysicalAbility(entity)`

```lua
function CheckedPhysicalAbility(entity)
    local entity = entity or context.Source
    local isStr = context.CheckedAbility == Ability.Strength
    local isDex = context.CheckedAbility == Ability.Dexterity
    local isCon = context.CheckedAbility == Ability.Constitution
    return ConditionResult(isStr or isDex or isCon)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
