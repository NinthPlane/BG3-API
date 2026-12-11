### Description

This event is thrown when the `_Item` defined is opened.

- The `Item` is usually either a door or a container.

### Full Definitions

`event Opened((ITEM)_Item)`

### Example(s)

```
IF
Opened((ITEM)_LossDoor)
AND
NOT DB_GlobalFlag((FLAG)_State_ViconiaDefeated)
THEN
PROC_SetRelationToPlayers((FACTION)_Viconia, 0);
PROC_SetRelationToPlayers((FACTION)_SharCultist_DoorGuard, 0);
```

### See Also

- [TemplateOpening](TemplateOpening.md)
- [Open](../Calls/Open.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Opened)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Opened)
- [Source](https://docs.baldursgate3.game/index.php?title=Opened)
