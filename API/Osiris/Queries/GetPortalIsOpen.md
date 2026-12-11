### Description

Returns whether the room portal associated with `_Item` is open.

### Further Information

- Fails if \_Item is invalid or not a room portal.
- `_Bool`: 1 if the room portal associated with \_Item is open, 0 otherwise.

### Full Definitions

`query GetPortalIsOpen((ITEM)_Item, [out](INTEGER)_Bool)`

### Example(s)

```
IF
PlatformDestroyed(_TollhouseDestructibleFloor)
AND
GetPortalIsOpen((ITEM)_Tollhouse_BlockedDoor, 0)
THEN
SetPortalIsOpen((ITEM)_Tollhouse_BlockedDoor, 1);
```

### See Also

- [SetPortalIsOpen](../Calls/SetPortalIsOpen.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetPortalIsOpen)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetPortalIsOpen)
- [Source](https://docs.baldursgate3.game/index.php?title=GetPortalIsOpen)
