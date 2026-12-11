### Description

Checks if a chosen Ruleset Modifier set to a specific value.

Look for a ruleset in UUID Object Editor in RulesetModifiers and make sure you’re using the correct query according to the type of a ruleset.

### Further Information

[GetRulesetModifierBool](GetRulesetModifierBool.md) can return the value of a chosen Ruleset.

### Full Definitions

`query CheckRulesetModifierBool((RULESETMODIFIER)_Modifier, (INTEGER)_Value, [out](INTEGER)_Result)`

### Example(s)

```
IF
LevelLoaded(_LevelName)
AND
CheckRulesetModifierBool(HONOUR_STATS_ef0506df-da9f-40e2-903a-1349523c1ae4,1,1)
THEN
PROC_HonorMode_Enable(_LevelName);
```

### See Also

- [CheckRulesetModifierString](CheckRulesetModifierString.md)
- [CheckRulesetModifierFloat](CheckRulesetModifierFloat.md)
- [CheckRulesetModifierInt](CheckRulesetModifierInt.md)
- [GetRulesetModifierBool](GetRulesetModifierBool.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CheckRulesetModifierBool)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CheckRulesetModifierBool)
- [Source](https://docs.baldursgate3.game/index.php?title=CheckRulesetModifierBool)
