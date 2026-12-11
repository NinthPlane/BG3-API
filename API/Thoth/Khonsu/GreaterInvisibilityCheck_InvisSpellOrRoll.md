### Full Definitions

`khonsu function GreaterInvisibilityCheck_InvisSpellOrRoll()`

```lua
function GreaterInvisibilityCheck_InvisSpellOrRoll()
    local invisSpell = IsStatusEvent(StatusEvent.OnSpellCast) and HasSpellFlag(SpellFlags.Invisible)
	if (invisSpell.Result) then
		return ConditionResult(false)
	end

	local numberOfSuccesses = GetStatusDuration('GREATER_INVISIBILITY_SUCCESS')

	local DC = 15 + (numberOfSuccesses * numberOfSuccesses)

	local skillCheck = SkillCheck(Skill.Stealth, DC, false, false, context.Target, context.Target)

    return ConditionResult(not skillCheck.Result)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Honor/Scripts/thoth/helpers/CommonConditions.khn)

`khonsu function GreaterInvisibilityCheck_InvisSpellOrRoll()`

```lua
function GreaterInvisibilityCheck_InvisSpellOrRoll()
    local invisSpell = IsStatusEvent(StatusEvent.OnSpellCast) and HasSpellFlag(SpellFlags.Invisible)
	if (invisSpell.Result) then
		return ConditionResult(false)
	end

	local numberOfSuccesses = GetStatusDuration('GREATER_INVISIBILITY_SUCCESS')

	local DC = 15 + numberOfSuccesses

	local skillCheck = SkillCheck(Skill.Stealth, DC, false, false, context.Target, context.Target)

    return ConditionResult(not skillCheck.Result)
end
```
[Source](https://bg3.norbyte.dev/search?iid=Mods/Shared/Scripts/thoth/helpers/CommonConditionsDev.khn)
