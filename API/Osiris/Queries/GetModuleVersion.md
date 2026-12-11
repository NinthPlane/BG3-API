
### Full Definitions

`query GetModuleVersion((STRING)_Name, [out](INTEGER)_Major, [out](INTEGER)_Minor, [out](INTEGER)_Revision, [out](INTEGER)_Build)`

### Example(s)

```
PROC
PROC_BG3_StoreCurrentVersion()
AND
GetModuleVersion("GustavX",_Major,_Minor,_Revision,_Build)
THEN
DB_BG3Version_Trace(_Major,_Minor,_Revision,_Build);
SysClear("DB_BG3Version",4);
DB_BG3Version(_Major,_Minor,_Revision,_Build);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.BG3_SavegamePatchHelpers)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetModuleVersion)
