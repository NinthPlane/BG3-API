### Full Definitions

`khonsu function SourceSpellDC(fallbackDC, entity, ability)`

```lua
function SourceSpellDC(fallbackDC, entity, ability)
    local entity = entity or context.Source
	local spellDC = fallbackDC or 10 -- Global default so that we don't return 0
    local ability = ability or context.PreferredCastingAbility
	if entity.IsValid then
        try
		    spellDC = CalculateSpellDC(ability, entity)
        catch e then
        end
	end
	return spellDC
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
