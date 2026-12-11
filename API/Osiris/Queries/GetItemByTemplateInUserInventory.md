### Description

Returns the first `_Item` matching the given `_ItemTemplate` in the inventory of the specified `_Character` or any other inventories controlled by that User.

**Return Values:**

- `_Item`: returns the name and GUID of the item.

### Further Information

This call is not often used, consider [GetItemByTemplateInPartyInventory](GetItemByTemplateInPartyInventory.md) instead.

### Full Definitions

`query GetItemByTemplateInUserInventory((ITEMROOT)_ItemTemplate, (CHARACTER)_Character, [out](ITEM)_Item)`

### Example(s)

```
IF
EnteredTrigger(_Character, _ItemCheckTrigger)
AND
GetItemByTemplateInUserInventory((ITEMROOT)_ItemTemplate, (CHARACTER)_Character, (ITEM)_Item)
THEN
//Do whatever you plan to do with the _Item
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetItemByTemplateInUserInventory)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetItemByTemplateInUserInventory)
- [Source](https://docs.baldursgate3.game/index.php?title=GetItemByTemplateInUserInventory)
