### Full Definitions

`khonsu function HasAttackDamageDoneForType(value)`

```lua
function HasAttackDamageDoneForType(value)
    return ConditionResult(context.AttackDescription.GetDamageDoneForType(value) > 0)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
