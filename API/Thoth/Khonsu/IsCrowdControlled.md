### Full Definitions

`khonsu function IsCrowdControlled(entity)`

```lua
function IsCrowdControlled(entity)
    local entity = entity or context.Target
	return HasAnyStatus({'SG_Fleeing','SG_Incapacitated','SG_Stunned','SG_Unconscious','SG_Restrained'}, {}, {}, entity)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
