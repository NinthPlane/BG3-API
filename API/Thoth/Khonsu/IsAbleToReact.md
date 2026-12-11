### Full Definitions

`khonsu function IsAbleToReact(entity)`

```lua
function IsAbleToReact(entity)
    local entity = entity or context.Target

    return ~IsCrowdControlled(entity) & ~Dead(entity) & ~(Self(context.Target, entity) & IsKillingBlow())
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
