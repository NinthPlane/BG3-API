### Description

This event is thrown when the `_Item` defined is closed.

- The `_Item` is usually a container or a door.

### Full Definitions

`event Closed((ITEM)_Item)`

### Example(s)

```
IF
Closed(_Door)
AND
DB_DoorsPreviousState(_Door, "open")
THEN
NOT DB_DoorsPreviousState(_Door, "open");
```

### See Also

- [Close](../Calls/Close.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Closed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Closed)
- [Source](https://docs.baldursgate3.game/index.php?title=Closed)
