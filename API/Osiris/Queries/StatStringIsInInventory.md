### Description

Returns the `_Amount` of instances of a specific `_StatString` is in a specific `_InventoryHolder`’s inventory.

**Return Values:**

`_Amount`:

- The number of objects in the inventory that match the `_StatString`

### Further Information

`_InventoryHolder` can be a character or an item.

Consider looking by RootTemplate instead of Stats by using [TemplateIsInInventory](TemplateIsInInventory.md) instead.

### Full Definitions

`query StatStringIsInInventory((STRING)_StatName, (GUIDSTRING)_InventoryHolder, [out](INTEGER)_Amount)`

### Example(s)

```
IF
FlagSet((FLAG)CheckForItemX_00000000-0000-0000-0000-000000000000), _InventoryHolder, _)
AND
StatStringIsInInventory("UNI_ItemX", _InventoryHolder, _Amount)
AND
_Amount >= 1
THEN
//Do whatever you want if the item is present
```

### See Also

- [TemplateIsInInventory](TemplateIsInInventory.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StatStringIsInInventory)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=StatStringIsInInventoryOf)
- [Source](https://docs.baldursgate3.game/index.php?title=StatStringIsInInventoryOf)
