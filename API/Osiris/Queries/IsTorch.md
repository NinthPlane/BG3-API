### Description

Checks if `_Item` is a torch.

**Return Values:**

- `_Bool`: 0 if `_Item` is not a torch, 1 if `_Item` is a torch.

### Full Definitions

`query IsTorch((ITEM)_Item, [out](INTEGER)_Bool)`

### Example(s)

```
QRY
QRY_GLO_Tutorials_HasTorchEquipped((CHARACTER)_Player)
AND
DB_EquippedItemSlots(_Slot)
AND
GetEquippedItem(_Player,_Slot,_Torch)
AND
IsTorch(_Torch,1)
THEN
DB_NOOP(1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsTorch)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsTorch)
- [Source](https://docs.baldursgate3.game/index.php?title=IsTorch)
