
### Full Definitions

`event ModuleLoadedinSavegame((STRING)_Name, (INTEGER)_Major, (INTEGER)_Minor, (INTEGER)_Revision, (INTEGER)_Build)`

### Example(s)

```
IF
ModuleLoadedinSavegame("GustavDev",_Major,_Minor,_Revision,_Build)
AND
QRY_BG3_SavegameUndefinedOrIsOlderThan(_Major,_Minor,_Revision,_Build)
THEN
SysClear("DB_BG3Version_Savegame",4);
DB_BG3Version_Savegame(_Major,_Minor,_Revision,_Build);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.BG3_SavegamePatchHelpers)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ModuleLoadedinSavegame)
