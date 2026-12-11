### Description

Checks if the `_Object` is in the inventory of the `_Source` or in any party inventory accessible to them, including camp chests.

The return value `_Bool` is 1 if it is in any of these inventories and 0 if it is not.

### Full Definitions

`query IsInMagicPockets((GUIDSTRING)_Object, (GUIDSTRING)_Source, [out](INTEGER)_Bool)`

### Example(s)

```
IF
FlagSet(_Flag, _Character, _ID)
AND
DB_GLO_ItemInventoryLockFlag(_Item, _Flag, _)
AND
DB_Players((CHARACTER)_Character)
AND
IsInMagicPockets(_Item, (CHARACTER)_Character, 1)
THEN
ToInventory(_Item, _Character, -1, 0, 1);
ApplyStatus(_Item, "GEN_INVENTORYBOUND", -1.0, 1, NULL_00000000-0000-0000-0000-000000000000);
DB_GLO_ItemInventoryLockFlag_Locked(_Item, _ID);
ClearFlag(_Flag, _Character, _ID);
```

### See Also

- [SetMagicPocketsFlag](../Calls/SetMagicPocketsFlag.md)
- [MagicPocketsDrop](../Calls/MagicPocketsDrop.md)
- [MagicPocketsDropByTemplate](../Calls/MagicPocketsDropByTemplate.md)
- [MagicPocketsDestroyLocalItemsByTemplate](../Calls/MagicPocketsDestroyLocalItemsByTemplate.md)
- [MagicPocketsDestroyLocalItemsByTag](../Calls/MagicPocketsDestroyLocalItemsByTag.md)
- [MagicPocketsMoveTo](../Calls/MagicPocketsMoveTo.md)
- [MagicPocketsMoveToByTemplate](../Calls/MagicPocketsMoveToByTemplate.md)
- [MagicPocketsMoveToByTag](../Calls/MagicPocketsMoveToByTag.md)
- [ClearMagicPocketsFlag](../Calls/ClearMagicPocketsFlag.md)
- [TaggedItemsGetCountInMagicPockets](TaggedItemsGetCountInMagicPockets.md)
- [TemplateGetCountInMagicPockets](TemplateGetCountInMagicPockets.md)
- [StatStringGetCountInMagicPockets](StatStringGetCountInMagicPockets.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsInMagicPockets)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsInMagicPockets)
- [Source](https://docs.baldursgate3.game/index.php?title=IsInMagicPockets)
