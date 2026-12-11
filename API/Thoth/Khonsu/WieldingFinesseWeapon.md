### Full Definitions

`khonsu function WieldingFinesseWeapon(entity)`

```lua
function WieldingFinesseWeapon(entity)
	-- Default to Target, like cpp functions
    entity = entity or context.Target
    return WieldingWeapon('Finesse', false, false, entity) | WieldingWeapon('Finesse', true, false, entity)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
