### Description

Make certain player character leave the shared FTB instance without the instance ending (will be dragged in the FTB back near other entities in FTB).

### Full Definitions

`call LeaveSharedTurnBaseMode((CHARACTER)_PlayerCharacter)`

### Example(s)

```
IF
LeftTrigger(_Player, _FTBArea)
AND
DB_FTBTriggers(_FTBArea)
THEN
LeaveSharedTurnBaseMode((CHARACTER)_Player);
```

### See Also

- [SharedTurnBaseMode](SharedTurnBaseMode.md)
- [EnterSharedTurnBaseMode](EnterSharedTurnBaseMode.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+LeaveSharedTurnBaseMode)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=LeaveSharedTurnBaseMode)
- [Source](https://docs.baldursgate3.game/index.php?title=LeaveSharedTurnBaseMode)
