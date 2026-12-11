
### Full Definitions

`call SetAchievementProgressForPlayer((STRING)_AchievementID, (CHARACTER)_Character, (INTEGER)_Progress)`

### Example(s)

```
PROC
PROC_Achievements_SetProgress((STRING)_Achievement,(INTEGER)_Progress,(CHARACTER)_Player)
AND
NOT DB_Achievements_Completed(_Achievement,_Player)
THEN
SetAchievementProgressForPlayer(_Achievement,_Player,_Progress);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.SharedDev.GLO_Achievements)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetAchievementProgressForPlayer)
