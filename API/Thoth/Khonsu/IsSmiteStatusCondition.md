### Full Definitions

`khonsu function IsSmiteStatusCondition()`

```lua
function IsSmiteStatusCondition()
    return (StatusId('BLINDING_SMITE_BLINDED') | StatusId('BRANDING_SMITE') | StatusId('SEARING_SMITE') | StatusId('FRIGHTENED') | StatusId('BANISHING_SMITE') | StatusId('STAGGERING_SMITE'))
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
