### Full Definitions

`khonsu function Unarmed(entity)`

```lua
function Unarmed(entity)
	-- Default to Target, like cpp functions
	entity = entity or context.Target
    return ~WieldingWeapon('Ammunition', false, true, entity) & ~WieldingWeapon('Melee', false, true, entity)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
