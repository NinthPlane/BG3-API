### Full Definitions

`khonsu function InitialHideCheck()`

```lua
function InitialHideCheck()
    local isInCombat = Combat(context.Source)
    local isSneaking = HasStatus('SNEAKING', context.Source)
    if isInCombat.Result and not isSneaking.Result then
        local skillCheck = SkillCheck(Skill.Stealth,10)
        return ConditionResult(skillCheck.Result,{},{},skillCheck.Chance)
    end
    return ConditionResult(true)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
