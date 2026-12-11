### Description

Returns the `_Count` of items of the given `_ItemTemplate` in the inventory of the specified `_InventoryHolder`.

**Return Values:**

- `_Count`: the number of instances of the given template in the inventory, can be **0**.

### Further Information

`_InventoryHolder` can be a character or an item.

### Full Definitions

`query TemplateIsInInventory((ITEMROOT)_ItemTemplate, (GUIDSTRING)_InventoryHolder, [out](INTEGER)_Count)`

### Example(s)

```
IF
FlagSet((FLAG)CheckForItemX_00000000-0000-0000-0000-000000000000), _InventoryHolder, _)
AND
TemplateIsInInventory(ItemXTemplate_00000000-0000-0000-0000-000000000000, _InventoryHolder, _Count)
AND
_Count >= 1
THEN
//Do whatever you want with the item
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TemplateIsInInventory)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TemplateIsInInventory)
- [Source](https://docs.baldursgate3.game/index.php?title=TemplateIsInInventory)
