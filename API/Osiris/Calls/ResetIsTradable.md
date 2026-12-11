### Description

Sets the `IsTradableType` of an object or `_Entity` back to its default state.

### Further Information

More information on the different tradable states an object or `_Entity` can be set to can be found here [SetIsTradable](SetIsTradable.md).

### Full Definitions

`call ResetIsTradable((GUIDSTRING)_Entity)`

### Example(s)

```
PROC
PROC_Prelude_PlayerPickedUpStone((ITEM)_Stone, (CHARACTER)_Player, _)
AND
DB_GlobalFlag(_State_StonesAtBeach)
AND
DB_Prelude_LostStones(_Stone)
THEN
NOT DB_Prelude_LostStones(_Stone);
ResetIsTradable(_Stone);
PROC_Prelude_CheckAllStonesReceived((CHARACTER)_Player);
```

### See Also

- [SetIsTradable](SetIsTradable.md)
- [IsTradable](../Queries/IsTradable.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ResetIsTradable)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ResetIsTradable)
- [Source](https://docs.baldursgate3.game/index.php?title=ResetIsTradable)
