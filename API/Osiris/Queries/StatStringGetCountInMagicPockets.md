### Description

Returns the number of items that have the `_StatName` stats in the inventory of `_Source` or any party inventories accessible to them (including camp chests) as `_Amount`.

### Full Definitions

`query StatStringGetCountInMagicPockets((STRING)_StatName, (CHARACTER)_Player, [out](INTEGER)_Amount)`

### Example(s)

```
QRY
QRY_GLO_Tutorials_UserHasLockpick((CHARACTER)_Player)
AND
StatStringGetCountInMagicPockets("OBJ_Kit_ThievesTools", _Player, _Count)
AND
_Count > 0
THEN
DB_NOOP(1);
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
- [IsInMagicPockets](IsInMagicPockets.md)
- [TaggedItemsGetCountInMagicPockets](TaggedItemsGetCountInMagicPockets.md)
- [TemplateGetCountInMagicPockets](TemplateGetCountInMagicPockets.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StatStringGetCountInMagicPockets)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=StatStringGetCountInMagicPockets)
- [Source](https://docs.baldursgate3.game/index.php?title=StatStringGetCountInMagicPockets)
