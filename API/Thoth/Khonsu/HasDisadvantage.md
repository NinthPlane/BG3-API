### Full Definitions

`khonsu function HasDisadvantage(attackType)`

```lua
function HasDisadvantage(attackType)
    attackType = attackType or AttackType.None
    result = GetAttackAdvantage(context.Source, context.Target, attackType)
    if result == AdvantageState.Both then
        return ConditionResult(false, {ConditionError("Advantage")})
    end
    return ConditionResult(result == AdvantageState.Disadvantage, {ConditionError("NotDisadvantage")}, {ConditionError("Disadvantage")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
