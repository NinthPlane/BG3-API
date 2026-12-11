### Description

An event that happens just before an item is about to be moved, returning both the item about to be moved and the character attempting to move it.

Parameters:

- `_Item` - The item being moved
- `_Character` - The character doing the moving

### Full Definitions

`event PreMovedBy((ITEM)_Item, (CHARACTER)_Character)`

### Example(s)

```
IF
PreMovedBy(_EnvoySkull, _)
THEN
SetGravity(_EnvoyMessage, GRAVITYTYPE.Enabled);
```

### See Also

- [MovedBy](MovedBy.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+PreMovedBy)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=PreMovedBy)
- [Source](https://docs.baldursgate3.game/index.php?title=PreMovedBy)
