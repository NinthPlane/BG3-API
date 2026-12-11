### Full Definitions

`khonsu function HasExtraAttackPassive(entity)`

```lua
function HasExtraAttackPassive(entity)
    local entity = entity or context.target
    return HasPassive('ExtraAttack', entity) | HasPassive('ExtraAttack_2', entity)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
