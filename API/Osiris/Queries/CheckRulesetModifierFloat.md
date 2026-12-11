### Description

Checks if a chosen Ruleset Modifier set to a specific value.

Look for a ruleset in UUID Object Editor in RulesetModifiers and make sure you’re using the correct query according to the type of a ruleset.

### Further Information

[GetRulesetModifierFloat](GetRulesetModifierFloat.md) can return the value of a chosen Ruleset.

### Full Definitions

`query CheckRulesetModifierFloat((RULESETMODIFIER)_Modifier, (REAL)_Value, [out](INTEGER)_Result)`

### Example(s)

```
PROC
PROC_IronThrone_SetTotalTurns()
AND
DB_IronThrone_TotalTurnsDifficultySetting(_Difficulty, _TotalTurns)
AND
CheckRulesetModifierString(SCRIPTED_COMBAT_MECHANICS_cac2d8bd-c197-4a84-9df1-f86f54ad4521,_Difficulty,1)
THEN
DB_IronThrone_TotalTurns(_TotalTurns);
```

### See Also

- [CheckRulesetModifierString](CheckRulesetModifierString.md)
- [CheckRulesetModifierBool](CheckRulesetModifierBool.md)
- [CheckRulesetModifierInt](CheckRulesetModifierInt.md)
- [GetRulesetModifierFloat](GetRulesetModifierFloat.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CheckRulesetModifierFloat)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CheckRulesetModifierFloat)
- [Source](https://docs.baldursgate3.game/index.php?title=CheckRulesetModifierFloat)
