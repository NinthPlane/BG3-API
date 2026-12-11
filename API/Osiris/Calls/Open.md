### Description

Sets the `_Item` defined to be opened.

### Full Definitions

`call Open((ITEM)_Item)`

### Example(s)

```
PROC
PROC_BlockUseOfItem(_Player, (ITEM)_GoblinCageDoor)
AND
IsLocked((ITEM)_GoblinCageDoor, 0)
THEN
Open(_GoblinCageDoor);
DB_CustomUseItemResponse(_Player, _GoblinCageDoor, 0);
```

### See Also

- [Opened](../Events/Opened.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Open)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Open)
- [Source](https://docs.baldursgate3.game/index.php?title=Open)
