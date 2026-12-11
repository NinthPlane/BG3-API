### Full Definitions

`khonsu function IsMeleeSpellAttack()`

```lua
function IsMeleeSpellAttack()
    result = context.HitDescription.AttackType == AttackType.MeleeSpellAttack
    return ConditionResult(result)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
