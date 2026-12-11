### Full Definitions

`khonsu function IsLivingBeing(entity)`

```lua
function IsLivingBeing(entity)
    entity = entity or context.Target
    result = Character(entity) & ~(IsInorganic(entity) | Tagged('UNDEAD', entity) | Tagged('GHOST', entity))
    return result
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
