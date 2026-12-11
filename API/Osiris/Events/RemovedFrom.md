### Description

Event thrown when an object is removed from a particular inventory.

Parameters:

- `_Object` - The object that was removed
- `_InventoryHolder` - the inventory the item was removed from

### Further Information

Used for a specific item. If you want to check based on a template, use [TemplateRemovedFrom](TemplateRemovedFrom.md).

### Full Definitions

`event RemovedFrom((GUIDSTRING)_Object, (GUIDSTRING)_InventoryHolder)`

### Example(s)

```
IF
RemovedFrom(_KarsusNotes, _Player_Gale)
THEN
ClearFlag((FLAG)_State_HasKarsusBookInInventory);
```

### See Also

- [TemplateRemovedFrom](TemplateRemovedFrom.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RemovedFrom)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RemovedFrom)
- [Source](https://docs.baldursgate3.game/index.php?title=RemovedFrom)
