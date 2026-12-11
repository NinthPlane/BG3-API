### Description

Returns whether a specific `_Item` is in the party’s inventory. Can also optionally move that `_Item` if it is found to a specific `_Character`’s inventory if `_MoveAndReport` is set to **1**.

**Return Values:**

- **Success/Failure**: Default return value.
- `_Bool`: **0** if the condition is not satisfied, **1** otherwise

### Full Definitions

`query ItemIsInPartyInventory((ITEM)_Item, (CHARACTER)_Character, (INTEGER)_MoveAndReport, [out](INTEGER)_Bool)`

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ItemIsInPartyInventory)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ItemIsInPartyInventory)
- [Source](https://docs.baldursgate3.game/index.php?title=ItemIsInPartyInventory)
