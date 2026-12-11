### Description

Hides that particular tutorial for the user who owns the `_Character`, if it’s showing, and sets it as shown.

### Full Definitions

`call HideTutorial((CHARACTER)_Character, (UNIFIEDTUTORIAL)_TutorialGuid)`

### Example(s)

```
// Summons Tutorial
IF
DB_PlayerSummons(_Summon)
AND
CharacterGetOwner(_Summon, _Player)
AND
NOT DB_Is_InCombat(_Player, _)
THEN
PROC_ShowUnifiedTutorialForPlayer((CHARACTER)_Player, (UNIFIEDTUTORIAL)_SummonsTutorial);
IF
GainedControl(_Summon)
AND
CharacterGetOwner(_Summon, _Player)
AND
DB_Players(_Player)
THEN
HideTutorial(_Player, (UNIFIEDTUTORIAL)_SummonsTutorial);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+HideTutorial)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=HideTutorial)
- [Source](https://docs.baldursgate3.game/index.php?title=HideTutorial)
