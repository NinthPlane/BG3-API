### Full Definitions

`khonsu function IsOnFire()`

```lua
function IsOnFire()
    result = HasStatus('BURNING') | HasStatus('FLAMING_SPHERE_AURA')
    return ConditionResult(result.Result, {ConditionError("IsNotOnFire")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
