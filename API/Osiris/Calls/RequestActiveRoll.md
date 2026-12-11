### Description

This call triggers an active skill check roll on a chosen character, opening a roll window. After finishing the roll, it will send a [RollResult](../Events/RollResult.md) event.

Parameters:

- `_Roller` — The character whose skills are going to be used
- `_RollSubject`— The object about which the roll is
- `_RollType`— The type of a skill check
  - In BG3 it’s `"RawAbility"` or `"SkillCheck"`
- `_SkillOrAbility` — The skill or ability that is going to be used in the roll
  - Examples for BG3: `"Strength"`, `"SleightOfHand"`, `"Arcana"`
- `_DifficultyClassID` — The difficulty of a roll, using a DifficultyClass object from UUID table
- `_RollerAdvantage` — Does the character have an advantage for this roll or not.
  - 1 - Has Advantage; 0 - Doesn’t have Advantage
- `_Event` — A string for an event that is called when the roll is done.
  - You should catch a [RollResult](../Events/RollResult.md) event, using this string.

### Further Information

- There’s an older call that doesn’t have `_RollType` or `_RollerAdvantage`
  - Those are `"RawAbility"` and `0` by default.
- If you want to roll a passive skill check against someone else’s skill (e.g. D&D-style “Athletics” against other character’s “Athletics”), use [RequestActiveRollVersusSkill](RequestActiveRollVersusSkill.md).

### Full Definitions

`call RequestActiveRoll((CHARACTER)_Roller, (GUIDSTRING)_RollSubject, (STRING)_RollType, (STRING)_SkillOrAbility, (DIFFICULTYCLASS)_DifficultyClassID, (INTEGER)_RollerAdvantage, (STRING)_Event)`

`call RequestActiveRoll((CHARACTER)_Roller, (GUIDSTRING)_RollSubject, (STRING)_SkillOrAbility, (DIFFICULTYCLASS)_DifficultyClassID, (STRING)_Event)`

### Example(s)

```
PROC
PROC_StuckHalfElfRubble_OutOfDialogFallback((CHARACTER)_Character)
AND
GetFlag(_StuckHalfElf_State_Failed, _Character, 0)
THEN
RequestActiveRoll(_Character, _StuckHalfElfRubble, "RawAbility", "Strength", (DIFFICULTYCLASS)_DC_Legacy_10, 0, "StuckHalfElfMove");
```

### See Also

- [RequestPassiveRoll](RequestPassiveRoll.md)
- [RollResult](../Events/RollResult.md)
- [DialogRollResult](../Events/DialogRollResult.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RequestActiveRoll)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RequestActiveRoll)
- [Source](https://docs.baldursgate3.game/index.php?title=RequestActiveRoll)
