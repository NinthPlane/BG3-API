### Description

When the value of a Ruleset Modifier changes, this event triggers.

Look for a ruleset in UUID Object Editor in RulesetModifiers and make sure you’re using the correct query according to the type of a ruleset.

### Further Information

In BG3 this is used to check the overall difficulty:

- `SCRIPTED_COMBAT_MECHANICS_cac2d8bd-c197-4a84-9df1-f86f54ad4521`
- `EASY`
- `MEDIUM`
- `HARD`

You can also check for a value of a Ruleset Modifier at any point.

- [GetRulesetModifierString](../Queries/GetRulesetModifierString.md)
- [CheckRulesetModifierString](../Queries/CheckRulesetModifierString.md)

### Full Definitions

`event RulesetModifierChangedString((RULESETMODIFIER)_Modifier, (STRING)_Old, (STRING)_New)`

### Example(s)

```
IF
RulesetModifierChangedString(SCRIPTED_COMBAT_MECHANICS_cac2d8bd-c197-4a84-9df1-f86f54ad4521,(STRING)_OldDifficulty, (STRING)_NewDifficulty)
AND
DB_InRegion((CHARACTER)_PartyMember, (TRIGGER)_PhilgravesMansion_LairCurseArea)
AND
NOT DB_Dead(_PartyMember)
AND
DB_LOW_PhilgravesMansion_DifficultyLairCurses(_OldStatus,_OldDifficulty)
AND
DB_LOW_PhilgravesMansion_DifficultyLairCurses(_NewStatus,_NewDifficulty)
AND
HasActiveStatus(_PartyMember,_OldStatus,1)
THEN
RemoveStatus(_PartyMember,_OldStatus);
ApplyStatus(_PartyMember, _NewStatus, -1.0, 0, NULL_00000000-0000-0000-0000-000000000000);
```

### See Also

- [GetRulesetModifierString](../Queries/GetRulesetModifierString.md)
- [CheckRulesetModifierString](../Queries/CheckRulesetModifierString.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RulesetModifierChangedString)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RulesetModifierChangedString)
- [Source](https://docs.baldursgate3.game/index.php?title=RulesetModifierChangedString)
