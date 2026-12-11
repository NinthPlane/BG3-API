### Description

Returns the first `_Item` matching the given `_ItemTemplate` and `_Tags` in the inventory of the specified `_InventoryHolder`.

- Not that while the input is called `_Tags`, it is in fact expecting a **single** Tag as a string.

**Return Values:**

- `_Item`: returns the name and GUID of the item.

### Further Information

`_InventoryHolder` can be a character or an item.

### Full Definitions

`query GetItemByTemplateTagInInventory((ITEMROOT)_ItemTemplate, (STRING)_Tags, (GUIDSTRING)_InventoryHolder, [out](ITEM)_Item)`

### Example(s)

```
//An example using a Player walking in to a trigger
IF
EnteredTrigger(_Player, _ItemTagCheckTrigger)
AND
GetItemByTemplateTagInInventory(_ItemTemplate, _Tag, _Player, _Item)
THEN
//Do whatever you need to with the _Item
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetItemByTemplateTagInInventory)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetItemByTemplateTagInInventory)
- [Source](https://docs.baldursgate3.game/index.php?title=GetItemByTemplateTagInInventory)
