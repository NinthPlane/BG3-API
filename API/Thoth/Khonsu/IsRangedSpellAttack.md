### Full Definitions

`khonsu function IsRangedSpellAttack()`

```lua
function IsRangedSpellAttack()
    result = context.HitDescription.AttackType == AttackType.RangedSpellAttack
    return ConditionResult(result)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
