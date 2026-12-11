### Description

Opens or closes the room portal associated with `_Item`.

### Further Information

All doors bordering a room automatically function as room portals, and when the door opens so does the associated room portal. So this call essentially is used when there’s a room portal that can’t be opened by a door.

### Full Definitions

`call SetPortalIsOpen((ITEM)_Item, (INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_RemoveBoudoirField()
AND
QRY_OnlyOnce("OpenBoudoir")
THEN
SetPortalIsOpen(_BoudoirMagicField, 1);
```

### See Also

- [GetPortalIsOpen](../Queries/GetPortalIsOpen.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetPortalIsOpen)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetPortalIsOpen)
- [Source](https://docs.baldursgate3.game/index.php?title=SetPortalIsOpen)
