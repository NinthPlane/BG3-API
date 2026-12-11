### Description

When the value of a Ruleset Modifier changes, this event triggers.

Look for a ruleset in UUID Object Editor in RulesetModifiers and make sure you’re using the correct query according to the type of a ruleset.

### Further Information

You can also check for a value of a Ruleset Modifier at any point.

- [GetRulesetModifierBool](../Queries/GetRulesetModifierBool.md)
- [CheckRulesetModifierBool](../Queries/CheckRulesetModifierBool.md)

### Full Definitions

`event RulesetModifierChangedBool((RULESETMODIFIER)_Modifier, (INTEGER)_Old, (INTEGER)_New)`

### Example(s)

```
IF
RulesetModifierChangedString(SCRIPTED_COMBAT_MECHANICS_cac2d8bd-c197-4a84-9df1-f86f54ad4521,_,"HARD")
AND
DB_CurrentLevel(_LevelName)
THEN
PROC_Hardcore_Enable(_LevelName);
```

### See Also

- [GetRulesetModifierBool](../Queries/GetRulesetModifierBool.md)
- [CheckRulesetModifierBool](../Queries/CheckRulesetModifierBool.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RulesetModifierChangedBool)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RulesetModifierChangedBool)
- [Source](https://docs.baldursgate3.game/index.php?title=RulesetModifierChangedBool)
