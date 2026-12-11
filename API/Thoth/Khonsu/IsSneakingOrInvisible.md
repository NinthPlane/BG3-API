### Full Definitions

`khonsu function IsSneakingOrInvisible()`

```lua
function IsSneakingOrInvisible()
    return HasStatus('SNEAKING',context.Source) | HasStatus('SG_Invisible',context.Source)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
