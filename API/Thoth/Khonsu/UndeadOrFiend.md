### Full Definitions

`khonsu function UndeadOrFiend(target)`

```lua
function UndeadOrFiend(target)
    target = target or context.Target

    return Tagged('UNDEAD', target) | Tagged('FIEND', target)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
