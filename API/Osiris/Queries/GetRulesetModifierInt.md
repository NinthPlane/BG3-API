### Description

Gets the current value of a chosen Ruleset Modifier.

Look for a ruleset in UUID Object Editor in RulesetModifiers and make sure you’re using the correct query according to the type of a ruleset.

### Further Information

[CheckRulesetModifierInt](CheckRulesetModifierInt.md) can check if a certain value is set for a chosen Ruleset Modifier.

### Full Definitions

`query GetRulesetModifierInt((RULESETMODIFIER)_Modifier, [out](INTEGER)_Value)`

### Example(s)

```
IF
LeftTrigger((CHARACTER)_PartyMember, (TRIGGER)_LairCurseArea)
AND
GetRulesetModifierString(SCRIPTED_COMBAT_MECHANICS_cac2d8bd-c197-4a84-9df1-f86f54ad4521,(STRING)_Difficulty)
AND
DB_DifficultyLairCurses(_Status,_Difficulty)
AND
HasActiveStatus(_PartyMember,_Status,1)
THEN
RemoveStatus(_PartyMember,_Status);

PROC
PROC_BloodOfLathander_StartQuestTimer((GUIDSTRING)_Player)
AND
NOT GetRulesetModifierString(SCRIPTED_COMBAT_MECHANICS_cac2d8bd-c197-4a84-9df1-f86f54ad4521,"EASY")
THEN
ObjectQuestTimerLaunch(_Player, "Lance_Explosion_QuestTimer", "BloodOfLathander_TurnTimer", 24000, 0);
```

### See Also

- [GetRulesetModifierString](GetRulesetModifierString.md)
- [GetRulesetModifierBool](GetRulesetModifierBool.md)
- [GetRulesetModifierFloat](GetRulesetModifierFloat.md)
- [CheckRulesetModifierInt](CheckRulesetModifierInt.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetRulesetModifierInt)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetRulesetModifierInt)
- [Source](https://docs.baldursgate3.game/index.php?title=GetRulesetModifierInt)
