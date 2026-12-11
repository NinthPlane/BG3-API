### Description

Checks if a chosen Ruleset Modifier set to a specific value.

Look for a ruleset in UUID Object Editor in RulesetModifiers and make sure you’re using the correct query according to the type of a ruleset.

### Further Information

[GetRulesetModifierInt](GetRulesetModifierInt.md) can return the value of a chosen Ruleset.

### Full Definitions

`query CheckRulesetModifierInt((RULESETMODIFIER)_Modifier, (INTEGER)_Value, [out](INTEGER)_Result)`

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
- [CheckRulesetModifierFloat](CheckRulesetModifierFloat.md)
- [CheckRulesetModifierBool](CheckRulesetModifierBool.md)
- [GetRulesetModifierInt](GetRulesetModifierInt.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CheckRulesetModifierInt)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CheckRulesetModifierInt)
- [Source](https://docs.baldursgate3.game/index.php?title=CheckRulesetModifierInt)
