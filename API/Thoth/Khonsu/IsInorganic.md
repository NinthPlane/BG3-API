### Full Definitions

`khonsu function IsInorganic(entity)`

```lua
function IsInorganic(entity)
    entity = entity or context.Target
    return Tagged('METAL', entity) | Tagged('CONSTRUCT', entity) | Tagged('STONE_CREATURE', entity)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
