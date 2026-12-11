### Description

Event thrown when an object that has a root template is removed from a particular inventory.

Parameters:

- `_ObjectTemplate`: the root template of the entity that was added.
- `_Object` - The object that was removed
- `_InventoryHolder` - the inventory the item was removed from

### Further Information

Used specifically for an item with a root template. If this isn’t important, you can use [RemovedFrom](RemovedFrom.md).

### Full Definitions

`event TemplateRemovedFrom((ROOT)_ObjectTemplate, (GUIDSTRING)_Object, (GUIDSTRING)_InventoryHolder)`

### Example(s)

```
IF
TemplateRemovedFrom(_LOOT_Gold, (ITEM)_Item, _Pickpocket)
THEN
ClearOwnership(_Item);
```

### See Also

- [RemovedFrom](RemovedFrom.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TemplateRemovedFrom)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TemplateRemovedFrom)
- [Source](https://docs.baldursgate3.game/index.php?title=TemplateRemovedFrom)
