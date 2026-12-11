### Description

Returns the first `_Item` matching the given `_Tags` in any inventory in the party of the specified `_Character`.

- Not that while the input is called `_Tags`, it is in fact expecting a **single** Tag as a string.

**Return Values:**

- `_Item`: returns the name and GUID of the item.

### Full Definitions

`query GetItemByTagInPartyInventory((STRING)_Tags, (CHARACTER)_Character, [out](ITEM)_Item)`

### Example(s)

```
//An example using a Player walking in to a trigger
IF
EnteredTrigger(_Player, _ItemTagCheckTrigger)
AND
GetItemByTagInPartyInventory(_Tag, _Player, _Item)
THEN
//Do whatever you need to with the _Item
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetItemByTagInPartyInventory)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetItemByTagInPartyInventory)
- [Source](https://docs.baldursgate3.game/index.php?title=GetItemByTagInPartyInventory)
