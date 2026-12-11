### Description

Shows a tutorial defined in UUID table(s) UnifiedTutorials to a user who is currently controlling the **CHARACTER** mentioned in the call.

### Full Definitions

`call ShowTutorial((CHARACTER)_Character, (UNIFIEDTUTORIAL)_TutorialGuid)`

`proc PROC_ShowUnifiedTutorialForPlayer((CHARACTER)_Character, (UNIFIEDTUTORIAL)_TutorialGuid)`

### Example(s)

```
//example A; shows tutorial about summons after a new entry in player summons DB
IF
DB_PlayerSummons(_Summon)
AND
CharacterGetOwner(_Summon, _Player)
AND
NOT DB_Is_InCombat(_Player, _)
THEN
PROC_ShowUnifiedTutorialForPlayer((CHARACTER)_Player, (UNIFIEDTUTORIAL)_Summons);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ShowTutorial)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ShowTutorial)
- [Source](https://docs.baldursgate3.game/index.php?title=ShowTutorial)
