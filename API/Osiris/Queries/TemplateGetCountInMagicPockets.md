### Description

Returns the number of items of the root template `_Root` in the inventory of `_Source` or any party inventories accessible to them (including camp chests) as `_Amount`.

### Full Definitions

`query TemplateGetCountInMagicPockets((ROOT)_Template, (GUIDSTRING)_Source, [out](INTEGER)_Amount)`

### Example(s)

```
QRY
QRY_GLO_Tutorials_UserHasLockpick((CHARACTER)_Player)
AND
TemplateGetCountInMagicPockets(_ThievesTools_A_Closed, _Player, _Count)
AND
_Count > 0
THEN
DB_NOOP(1);
QRY
QRY_GLO_Tutorials_UserHasLockpick((CHARACTER)_Player)
AND
TemplateGetCountInMagicPockets(_ThievesTools_A_Open, _Player, _Count)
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
- [StatStringGetCountInMagicPockets](StatStringGetCountInMagicPockets.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TemplateGetCountInMagicPockets)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TemplateGetCountInMagicPockets)
- [Source](https://docs.baldursgate3.game/index.php?title=TemplateGetCountInMagicPockets)
