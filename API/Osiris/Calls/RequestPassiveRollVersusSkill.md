### Description

This call triggers a background skill check roll on a chosen character against another entity’s skill roll.

Parameters are similar to [RequestPassiveRoll](RequestPassiveRoll.md), but here `_RollSubject` is going to make a roll of their own, using skill `_SubjectSkillOrAbility` and advantage `_SubjectAdvantage`.

### Full Definitions

`call RequestPassiveRollVersusSkill((CHARACTER)_Roller, (GUIDSTRING)_RollSubject, (STRING)_RollType, (STRING)_RollerSkillOrAbility, (STRING)_SubjectSkillOrAbility, (INTEGER)_RollerAdvantage, (INTEGER)_SubjectAdvantage, (STRING)_Event)`

### Example(s)

```
IF
CharacterOnCrimeSensibleActionNotification(_Investigator,_Region,_CrimeID,"CRIME_OsirisAssaultFindSourceInvestigators",_Dialog,_,_,_,_,1)
AND
DB_CRIME_InvestigateAssaultSourceLocation(_CrimeID,_Criminal,_CX,_CY,_CZ,_Victim,_StoryActionID)
AND
QRY_InvestigateAssaultSourceAdvantage(_Investigator)
AND
DB_QRYRTN_InvestigateAssaultSourceAdvantage(_InvestigatorAdvantage)
THEN
RequestPassiveRollVersusSkill(_Criminal,_Investigator,"RawAbility","Stealth","Perception",-1,_InvestigatorAdvantage,"CRIME_InvestigateAssaultSource");
```

### See Also

- [RollResult](../Events/RollResult.md)
- [RequestPassiveRoll](RequestPassiveRoll.md)
- [RequestActiveRollVersusSkill](RequestActiveRollVersusSkill.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RequestPassiveRollVersusSkill)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RequestPassiveRollVersusSkill)
- [Source](https://docs.baldursgate3.game/index.php?title=RequestPassiveRollVersusSkill)
