### Full Definitions

`khonsu function IsThrowAttackRoll()`

```lua
function IsThrowAttackRoll()
    local res = IsUnarmedAttack() & SpellTypeIs(SpellType.Throw) & HasWeaponProperty(WeaponProperties.Finesse, context.HitDescription.ThrownObject)
    return ConditionResult(res.Result)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
