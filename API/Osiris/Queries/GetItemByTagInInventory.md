### Description

Returns the first `_Item` matching the given `_Tags` in the inventory of the specified `_InventoryHolder`.

**Return Values:**

- `_Item`: returns the name and GUID of the item.

### Further Information

`_InventoryHolder` can be a character or an item.

`_Tags` is expecting a string tag expression and may include multiple Tags to check for. For example, the string “APPLE && PEAR” will return the first item it finds that has either the tag APPLE or PEAR.

### Full Definitions

`query GetItemByTagInInventory((STRING)_Tags, (GUIDSTRING)_InventoryHolder, [out](ITEM)_Item)`

### Example(s)

```
//An example using a Player walking in to a trigger
IF
EnteredTrigger(_Player, _ItemTagCheckTrigger)
AND
GetItemByTagInInventory(_Tag, _Player, _Item)
THEN
//Do whatever you need to with the _Item
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetItemByTagInInventory)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetItemByTagInInventory)
- [Source](https://docs.baldursgate3.game/index.php?title=GetItemByTagInInventory)
