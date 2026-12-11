### Full Definitions

`khonsu function HasAdvantage(attackType)`

```lua
function HasAdvantage(attackType)
    attackType = attackType or AttackType.None
    result = GetAttackAdvantage(context.Source, context.Target, attackType)
    if result == AdvantageState.Both then
        return ConditionResult(false, {ConditionError("Disadvantage")})
    end
    return ConditionResult(result == AdvantageState.Advantage, {ConditionError("NotAdvantage")}, {ConditionError("Advantage")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
