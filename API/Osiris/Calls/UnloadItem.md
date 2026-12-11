
### Full Definitions

`call UnloadItem((GUIDSTRING)_Target)`

### Example(s)

```
PROC
PROC_BG3_SavegamePatches_SetUnloadTag((GUIDSTRING)_Entity, (LEVELTEMPLATE)_CampLT, (STRING)_BugfixMarker)
AND
Exists(_Entity, 1)
AND
NOT DB_LevelTemplateLoaded(_CampLT)
AND
Concatenate(_BugfixMarker, "_Unloaded", _UnloadedBugfixMarker)
THEN
UnloadItem(_Entity);
DB_BUGFIX_Marker_GUS309397(_UnloadedBugfixMarker, _Entity, _CampLT);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.BG3_CleanUpCampTents_SavegamePatch)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+UnloadItem)
