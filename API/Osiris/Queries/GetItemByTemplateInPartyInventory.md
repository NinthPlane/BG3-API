### Description

Returns the first `_Item` matching the given `_ItemTemplate` in the inventory of the specified `_Character` or any other inventories of party members of that `_Character`.

**Return Values:**

- `_Item`: returns the name and GUID of the item.

### Full Definitions

`query GetItemByTemplateInPartyInventory((ITEMROOT)_ItemTemplate, (CHARACTER)_Character, [out](ITEM)_Item)`

### Example(s)

```
IF
EnteredTrigger(_Character, _ItemCheckTrigger)
AND
GetItemByTemplateInPartyInventory((ITEMROOT)_ItemTemplate, (CHARACTER)_Character, (ITEM)_Item)
THEN
//Do whatever you plan to do with the _Item
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetItemByTemplateInPartyInventory)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetItemByTemplateInPartyInventory)
- [Source](https://docs.baldursgate3.game/index.php?title=GetItemByTemplateInPartyInventory)
