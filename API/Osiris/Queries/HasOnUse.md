### Description

This query checks if the `_Item` has the given `_UseAction`, and `_Bool` returns 1 if yes or a 0 if no.

### Full Definitions

`query HasOnUse((ITEM)_Item, (STRING)_UseAction, [out](INTEGER)_Bool)`

### Example(s)

```
IF
AddedTo(_Item, _Player)
AND
DB_InitialTutorialsShown(1)
AND
DB_Players(_Player)
AND
HasOnUse(_Item,"skillbook",1)
THEN
PROC_ShowUnifiedTutorialForPlayer(_Player,(UNIFIEDTUTORIAL)_Skillbook);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+HasOnUse)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=HasOnUse)
- [Source](https://docs.baldursgate3.game/index.php?title=HasOnUse)
