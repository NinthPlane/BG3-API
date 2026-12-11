### Full Definitions

`khonsu function HasAnyExtraAttackQueued(entity)`

```lua
function HasAnyExtraAttackQueued(entity)
    local entity = entity or context.Target
	local result = HasAnyStatus({'EXTRA_ATTACK_Q','EXTRA_ATTACK_2_Q','EXTRA_ATTACK_WAR_MAGIC_Q','EXTRA_ATTACK_WAR_PRIEST_Q','MAG_MARTIAL_EXERTION_Q','WILDSTRIKE_EXTRA_ATTACK_Q','WILDSTRIKE_2_EXTRA_ATTACK_Q','STALKERS_FLURRY_Q','EXTRA_ATTACK_THIRSTING_BLADE_Q','COMMANDERS_STRIKE_D10_Q','COMMANDERS_STRIKE_D8_Q'},{},{}, entity, context.Source, false).Result
    return ConditionResult(result)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
