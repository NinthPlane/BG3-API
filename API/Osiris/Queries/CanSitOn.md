### Description

Returns whether `_Item` can be sat on.

### Further Information

This query returns **1** even if someone else is already occupying the item and there is no room for another character to "sit" on it, or if the item was marked as non-interactable.

- **Success/Failure**: Default return value.
- `_Bool`: **1** if the item has at least one of the following use actions: sit, lie, or constrain; **0** in other cases.

### Full Definitions

`query CanSitOn((ITEM)_Item, [out](INTEGER)_Bool)`

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CanSitOn)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CanSitOn)
- [Source](https://docs.baldursgate3.game/index.php?title=CanSitOn)
