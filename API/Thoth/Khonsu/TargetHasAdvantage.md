### Full Definitions

`khonsu function TargetHasAdvantage(attackType)`

```lua
function TargetHasAdvantage(attackType)
    attackType = attackType or AttackType.None
    result = GetAttackAdvantage(context.Target, context.Source, attackType)
    if result == AdvantageState.Both then
        return ConditionResult(false, {ConditionError("Disadvantage")})
    end
    return ConditionResult(result == AdvantageState.Advantage, {ConditionError("NotAdvantage")}, {ConditionError("Advantage")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
