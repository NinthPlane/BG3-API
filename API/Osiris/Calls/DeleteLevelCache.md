### Description

Deletes all the cache for `_LevelName` level.

### Full Definitions

`call DeleteLevelCache((STRING)_LevelName)`

### Example(s)

```
PROC
PROC_LevelLoadedOnce(_NewLevel)
AND
DB_Level_InaccessibleAfterLoading(_OldLevel,_NewLevel)
AND
NOT QRY_LevelCache_BlockDelete(_OldLevel)
THEN
DeleteLevelCache(_OldLevel);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DeleteLevelCache)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DeleteLevelCache)
- [Source](https://docs.baldursgate3.game/index.php?title=DeleteLevelCache)
