### Description

Makes the character who is the top inventory owner of the item start an Osiris task to drop that item at their current location.

### Further Information

To make the character drop the item at a specific location, see: [DropTo](DropTo.md).

Will fire event [DroppedBy](../Events/DroppedBy.md).

### Full Definitions

`call Drop((ITEM)_Item)`

### Example(s)

```
IF
AddedTo(_DropItem,_Owner,_)
AND
DB_AlwaysDrop((ITEM)_DropItem)
AND
IsCharacter(_Owner,1)
THEN
Drop(_DropItem);
```

### See Also

- [DropTo](DropTo.md)
- [DroppedBy](../Events/DroppedBy.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+Drop)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=Drop)
- [Source](https://docs.baldursgate3.game/index.php?title=Drop)
