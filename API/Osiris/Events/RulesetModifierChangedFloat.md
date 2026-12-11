### Description

When the value of a Ruleset Modifier changes, this event triggers.

Look for a ruleset in UUID Object Editor in RulesetModifiers and make sure you’re using the correct query according to the type of a ruleset.

### Further Information

You can also check for a value of a Ruleset Modifier at any point.

- [GetRulesetModifierFloat](../Queries/GetRulesetModifierFloat.md)
- [CheckRulesetModifierFloat](../Queries/CheckRulesetModifierFloat.md)

### Full Definitions

`event RulesetModifierChangedFloat((RULESETMODIFIER)_Modifier, (REAL)_Old, (REAL)_New)`

### Example(s)

```
IF
RulesetModifierChangedString(SCRIPTED_COMBAT_MECHANICS_cac2d8bd-c197-4a84-9df1-f86f54ad4521,(STRING)_OldDifficulty, (STRING)_NewDifficulty)
AND
DB_InRegion((CHARACTER)_PartyMember, (TRIGGER)_LairCurseArea)
AND
NOT DB_Dead(_PartyMember)
AND
DB_DifficultyLairCurses(_OldStatus,_OldDifficulty)
AND
DB_DifficultyLairCurses(_NewStatus,_NewDifficulty)
AND
HasActiveStatus(_PartyMember,_OldStatus,1)
THEN
RemoveStatus(_PartyMember,_OldStatus);
ApplyStatus(_PartyMember, _NewStatus, -1.0, 0, NULL_00000000-0000-0000-0000-000000000000);
```

### See Also

- [GetRulesetModifierFloat](../Queries/GetRulesetModifierFloat.md)
- [CheckRulesetModifierFloat](../Queries/CheckRulesetModifierFloat.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RulesetModifierChangedFloat)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RulesetModifierChangedFloat)
- [Source](https://docs.baldursgate3.game/index.php?title=RulesetModifierChangedFloat)
