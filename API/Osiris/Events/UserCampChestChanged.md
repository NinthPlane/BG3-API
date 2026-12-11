### Description

Is thrown when the camp `_Chest` is changed to a different `_UserID`.

### Full Definitions

`event UserCampChestChanged((INTEGER)_UserID, (ITEM)_Chest)`

### Example(s)

```
IF
UserCampChestChanged(_UserId,_Chest)
AND
_Chest != NULL_00000000-0000-0000-0000-000000000000
THEN
DB_Camp_UserCampChest(_UserId,_Chest);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+UserCampChestChanged)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=UserCampChestChanged)
- [Source](https://docs.baldursgate3.game/index.php?title=UserCampChestChanged)
