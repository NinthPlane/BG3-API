### Full Definitions

`khonsu function HasDippableWeapon()`

```lua
function HasDippableWeapon()
    result = WieldingWeapon('Dippable',false,false,context.Source) | WieldingWeapon('Dippable',true,false,context.Source)
    return ConditionResult(result.Result, {ConditionError("HasNotDippableWeapon")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
