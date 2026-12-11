### Full Definitions

`khonsu function HasCoatableWeapon()`

```lua
function HasCoatableWeapon() -- Coating weapons with poison or oils
    result = (WieldingWeapon('Dippable',false,false,context.Source) & ~WieldingWeapon('Torch',false,false,context.Source)) | (WieldingWeapon('Dippable',true,false,context.Source) & ~WieldingWeapon('Torch',true,false,context.Source))
    return ConditionResult(result.Result, {ConditionError("HasNotCoatableWeapon")})
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
