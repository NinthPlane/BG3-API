### Description

Returns whether a specific `_Item` is in any inventory owned by the user who controls the passed `_Character`. Can also optionally move that `_Item` if it is found to the `_Character`’s inventory if `_MoveAndReport` is set to **1**.

**Return Values:**

- **Success/Failure**: Default return value.
- `_Bool`: **0** if the condition is not satisfied, **1** otherwise

### Full Definitions

`query ItemIsInUserInventory((ITEM)_Item, (CHARACTER)_Character, (INTEGER)_MoveAndReport, [out](INTEGER)_Bool)`

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ItemIsInUserInventory)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ItemIsInUserInventory)
- [Source](https://docs.baldursgate3.game/index.php?title=ItemIsInUserInventory)
