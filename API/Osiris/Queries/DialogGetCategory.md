
### Full Definitions

`query DialogGetCategory((INTEGER)_InstanceID, [out](STRING)_Category)`

### Example(s)

```
PROC
PROC_ApplySavegamePatches()
AND
DB_DialogName(_Dialog,_Instance)
AND
NOT DialogGetCategory(_Instance,_)
THEN
DB_BUGFIX_Marker("GUS-303683",_Dialog,_Instance);
PROC_ClearDialogPlayers(_Instance);
PROC_ClearDialogNPCs(_Instance);
PROC_ClearDialogSpeakers(_Instance);
PROC_ClearDialogCounts(_Instance);
NOT DB_DialogName(_Dialog,_Instance);
NOT DB_DialogRequestFailed(_Dialog,_Instance);
NOT DB_DialogEnding(_Dialog,_Instance);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.Gustav.BG3_SavegamePatches)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogGetCategory)
