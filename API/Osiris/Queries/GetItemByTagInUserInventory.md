### Description

Returns the first `_Item` matching the given `_Tags` in any inventory of the User who controls the specified `_Character`.

**Return Values:**

- `_Item`: returns the name and GUID of the item.

### Further Information

`_Tags` is expecting a string tag expression and may include multiple Tags to check for. For example, the string “APPLE && PEAR” will return the first item it finds that has either the tag APPLE or PEAR.

Not commonly used, consider [GetItemByTagInPartyInventory](GetItemByTagInPartyInventory.md) instead.

### Full Definitions

`query GetItemByTagInUserInventory((STRING)_Tags, (CHARACTER)_Character, [out](ITEM)_Item)`

### Example(s)

```
//An example using a Player walking in to a trigger
IF
EnteredTrigger(_Player, _ItemTagCheckTrigger)
AND
GetItemByTagInUserInventory(_Tag, _Player, _Item)
THEN
//Do whatever you need to with the _Item
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetItemByTagInUserInventory)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetItemByTagInUserInventory)
- [Source](https://docs.baldursgate3.game/index.php?title=GetItemByTagInUserInventory)
