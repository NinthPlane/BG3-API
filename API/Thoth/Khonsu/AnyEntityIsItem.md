### Full Definitions

`khonsu function AnyEntityIsItem()`

```lua
function AnyEntityIsItem()
    return Item(context.Source) | Item(context.Target) | CrowdCharacter(context.Source) | CrowdCharacter(context.Target) | CrowdCharacter(context.Observer)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
