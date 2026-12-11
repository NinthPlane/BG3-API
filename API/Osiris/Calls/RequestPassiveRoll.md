### Description

This call triggers a background skill check roll on a chosen character, that will give a fail or success result shortly after in [RollResult](../Events/RollResult.md) event.

##### Parameters:

- `_Roller` — The character whose skills are going to be used
- `_RollSubject`— The object about which the roll is
- `_RollType`— The type of a skill check
  - In BG3 it’s `"RawAbility"`, `"SkillCheck"` or `"SavingThrow"`
- `_SkillOrAbility` — The skill or ability that is going to be used in the roll
  - Examples for BG3: `"Constitution"`, `"Perception"`, `"Performance"`
- `_DifficultyClassID` — The difficulty of a roll, using a DifficultyClass object from UUID table
- `_RollerAdvantage` — Does the character have an advantage for this roll or not.
  - 1 - Has Advantage; 0 - Doesn’t have Advantage
- `_Event` — A string for an event that is called when the roll is done.
  - You should catch a [RollResult](../Events/RollResult.md) event, using this string.

### Further Information

- There’s an older call that doesn’t have `_RollType` or `_RollerAdvantage`
  - Those are `"RawAbility"` and `0` by default.
- If you want to roll a passive skill check against someone else’s skill (e.g. D&D-style “Stealth” against “Perception”), use [RequestPassiveRollVersusSkill](RequestPassiveRollVersusSkill.md).

### Full Definitions

`call RequestPassiveRoll((CHARACTER)_Roller, (GUIDSTRING)_RollSubject, (STRING)_RollType, (STRING)_SkillOrAbility, (DIFFICULTYCLASS)_DifficultyClassID, (INTEGER)_RollerAdvantage, (STRING)_Event)`

`call RequestPassiveRoll((CHARACTER)_Roller, (GUIDSTRING)_RollSubject, (STRING)_SkillOrAbility, (DIFFICULTYCLASS)_DifficultyClassID, (STRING)_Event)`

### Example(s)

```
IF
EnteredTrigger(_Player, (TRIGGER)_PlagueShip_PlagueTrigger)
AND
NOT DB_PlagueShip_HadSavingThrow(_Player)
THEN
DB_PlagueShip_HadSavingThrow(_Player);
RequestPassiveRoll(_Player, _Player, "SavingThrow", "Constitution", (DIFFICULTYCLASS)_Act3_Hard, 0, "PlagueShip_PlagueRoll");
```

### See Also

- [RollResult](../Events/RollResult.md)
- [DialogRollResult](../Events/DialogRollResult.md)
- [RequestPassiveRollVersusSkill](RequestPassiveRollVersusSkill.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RequestPassiveRoll)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RequestPassiveRoll)
- [Source](https://docs.baldursgate3.game/index.php?title=RequestPassiveRoll)
