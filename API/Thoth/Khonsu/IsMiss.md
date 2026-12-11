### Full Definitions

`khonsu function IsMiss()`

```lua
function IsMiss()
    return HasDamageEffectFlag(DamageFlags.Miss) | HasDamageEffectFlag(DamageFlags.Dodge)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
