### Full Definitions

`khonsu function TargetHasDisadvantage(attackType)`

```lua
function TargetHasDisadvantage(attackType)
    attackType = attackType or AttackType.None
    result = GetAttackAdvantage(context.Target, context.Source, attackType)
    if result == AdvantageState.Both then
        return ConditionResult(false, {ConditionError("Advantage")})
    end
    return ConditionResult(result == AdvantageState.Disadvantage, {ConditionError("NotDisadvantage")}, {ConditionError("Disadvantage")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
