### Description

Makes the character who is the top inventory owner of the item start an Osiris task to drop that item at the specified location.

### Further Information

To make the character drop the item at their current location, see: [Drop](Drop.md).

Will fire [DroppedBy](../Events/DroppedBy.md).

### Full Definitions

`call DropTo((ITEM)_Item, (REAL)_X, (REAL)_Y, (REAL)_Z)`

### Example(s)

```
IF
AddedTo(_DropItem,_Owner,_)
AND
DB_AlwaysDrop((ITEM)_DropItem)
AND
IsCharacter(_Owner,1)
AND
GetPosition(_Owner,_X,_Y,_Z)
THEN
DropTo(_DropItem,_X,_Y,_Z);
```

### See Also

- [Drop](Drop.md)
- [DroppedBy](../Events/DroppedBy.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DropTo)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DropTo)
- [Source](https://docs.baldursgate3.game/index.php?title=DropTo)
