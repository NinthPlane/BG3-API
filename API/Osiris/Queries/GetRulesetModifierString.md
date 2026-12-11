### Description

Gets the current value of a chosen Ruleset Modifier.

Look for a ruleset in UUID Object Editor in RulesetModifiers and make sure you’re using the correct query according to the type of a ruleset.

### Further Information

In BG3 this is used to check the overall difficulty:

- `SCRIPTED_COMBAT_MECHANICS_cac2d8bd-c197-4a84-9df1-f86f54ad4521`
- `EASY`
- `MEDIUM`
- `HARD`

[CheckRulesetModifierString](CheckRulesetModifierString.md) can check if a certain value is set for a chosen Ruleset Modifier.

### Full Definitions

`query GetRulesetModifierString((RULESETMODIFIER)_Modifier, [out](STRING)_Value)`

### Example(s)

```
PROC
PROC_BloodOfLathander_StartQuestTimer((GUIDSTRING)_Player)
AND
GetRulesetModifierString(SCRIPTED_COMBAT_MECHANICS_cac2d8bd-c197-4a84-9df1-f86f54ad4521,"EASY")
THEN
ObjectQuestTimerLaunch(_Player, "Explosion_QuestTimer", "BloodOfLathander_TurnTimer", 42000, 0);

IF
LeftTrigger((CHARACTER)_PartyMember, (TRIGGER)_PhilgravesMansion_LairCurseArea)
AND
GetRulesetModifierString(SCRIPTED_COMBAT_MECHANICS_cac2d8bd-c197-4a84-9df1-f86f54ad4521,(STRING)_Difficulty)
AND
DB_DifficultyLairCurses(_Status,_Difficulty)
AND
HasActiveStatus(_PartyMember,_Status,1)
THEN
RemoveStatus(_PartyMember,_Status);
```

### See Also

- [GetRulesetModifierInt](GetRulesetModifierInt.md)
- [GetRulesetModifierFloat](GetRulesetModifierFloat.md)
- [GetRulesetModifierBool](GetRulesetModifierBool.md)
- [CheckRulesetModifierString](CheckRulesetModifierString.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetRulesetModifierString)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetRulesetModifierString)
- [Source](https://docs.baldursgate3.game/index.php?title=GetRulesetModifierString)
