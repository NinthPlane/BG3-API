### Full Definitions

`khonsu function FightingStyle_TwoWeapons(entity)`

```lua
function FightingStyle_TwoWeapons(entity)
	-- Default to Target, like cpp functions
    entity = entity or context.Target
    return WieldingWeapon('Melee', false, false, entity) & ~WieldingWeapon('Twohanded', false, false, entity) & WieldingWeapon('Melee', true, false, entity)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
