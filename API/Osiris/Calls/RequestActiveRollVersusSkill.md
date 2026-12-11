### Description

This call triggers an active skill check on a chosen character against another entity’s skill roll: meaning, that entity’s skill check result becomes the difficulty of a roll.

Parameters are similar to [RequestActiveRoll](RequestActiveRoll.md), but here `_RollSubject` is going to make a roll of their own, using skill `_SubjectSkillOrAbility` and advantage `_SubjectAdvantage`.

### Full Definitions

`call RequestActiveRollVersusSkill((CHARACTER)_Roller, (GUIDSTRING)_RollSubject, (STRING)_RollType, (STRING)_RollerSkillOrAbility, (STRING)_SubjectSkillOrAbility, (INTEGER)_RollerAdvantage, (INTEGER)_SubjectAdvantage, (STRING)_Event)`

### See Also

- [RollResult](../Events/RollResult.md)
- [RequestActiveRoll](RequestActiveRoll.md)
- [RequestPassiveRollVersusSkill](RequestPassiveRollVersusSkill.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RequestActiveRollVersusSkill)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RequestActiveRollVersusSkill)
- [Source](https://docs.baldursgate3.game/index.php?title=RequestActiveRollVersusSkill)
