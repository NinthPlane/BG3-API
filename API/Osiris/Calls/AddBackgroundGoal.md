### Description

Completes a given background goal for a certain player character, provided they have the correct background associated with the background goal, as defined in the BackgroundGoals and Backgrounds UUID tables. The Category ID is either “Act1“/”Act2”/”Act3” depending on in which level this goal was completed.

### Full Definitions

`call AddBackgroundGoal((CHARACTER)_Character, (GUIDSTRING)_Goal, (STRING)_CategoryId)`

### Example(s)

```
PROC
PROC_GLO_Backgrounds_GivePoint((CHARACTER)_Player, (GUIDSTRING)_UuidID)
AND
DB_ActiveLevel(_ActiveLevel)
AND
DB_GLO_Backgrounds_Category(_ActiveLevel, _Category)
THEN
AddBackgroundGoal(_Player, _UuidID, _Category);
```

### See Also

- [BackgroundGoalRewarded](../Events/BackgroundGoalRewarded.md)
- [BackgroundGoalFailed](../Events/BackgroundGoalFailed.md)
- [GiveInspirationPoints](GiveInspirationPoints.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AddBackgroundGoal)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AddBackgroundGoal)
- [Source](https://docs.baldursgate3.game/index.php?title=AddBackgroundGoal)
