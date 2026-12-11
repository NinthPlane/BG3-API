### Description

This query calculates a passive value of a target’s skill that doesn’t require a dice roll.

### Further Information

- Per D&D, a passive value is 10+Skill Modifier.
- If you’re looking for a background roll that doesn’t open an active roll window, look at [RequestPassiveRoll](../Calls/RequestPassiveRoll.md) instead.

### Full Definitions

`query CalculatePassiveSkill((GUIDSTRING)_Target, (STRING)_TargetSkill, [out](INTEGER)_SkillValue)`

### Example(s)

```
PROC
PROC_Tavern_CheckDrowArmourIdentification()
AND
DB_Players(_Player)
AND
CalculatePassiveSkill(_Player, "History", _Skill)
AND
_Skill >= 15
THEN
SetFlag(_Knows_DrowArmour, NULL_00000000-0000-0000-0000-000000000000, 0);
```

### See Also

- [RequestPassiveRoll](../Calls/RequestPassiveRoll.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CalculatePassiveSkill)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CalculatePassiveSkill)
- [Source](https://docs.baldursgate3.game/index.php?title=CalculatePassiveSkill)
