### Full Definitions

`khonsu function IsEntityThrownObject(entity)`

```lua
function IsEntityThrownObject(entity)
    local entity = entity or context.Target
    return context.HitDescription.ThrownObject == entity
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
