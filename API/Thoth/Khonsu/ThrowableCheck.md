### Full Definitions

`khonsu function ThrowableCheck()`

```lua
function ThrowableCheck()
    local result = Dead() | Item() | Ally()
    if not result.Result then
        local skillCheck = SkillCheck(Skill.Athletics,math.max(context.Target.GetPassiveSkill(Skill.Athletics),context.Target.GetPassiveSkill(Skill.Acrobatics)))
        return ConditionResult(skillCheck.Result, {}, {}, skillCheck.Chance)
    end

    return result
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditions.khn)
