### Full Definitions

`khonsu function HasVersatileOneHanded()`

```lua
function HasVersatileOneHanded()
	local hasVersatileWeapon = WieldingWeapon('Versatile', false, false, context.Source) & (WieldingWeapon('Melee', true, false, context.Source) | WieldingWeapon('Ammunition', true, false, context.Source) | HasShieldEquipped(context.Source))
	return hasVersatileWeapon
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
