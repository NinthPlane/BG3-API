
### Full Definitions

`event SavegameLoaded()`

### Example(s)

```
IF
SavegameLoaded()
AND
DB_DialogName(_Dialog,_)
AND
DB_END_GodsAndMonsters_SceneFades(_, (DIALOGRESOURCE)_Dialog, (CHARACTER)_)
THEN
PROC_Achievements_BG3_EndingAchievementsHook();
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.GLO_Achievements_Gustav)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SavegameLoaded)
