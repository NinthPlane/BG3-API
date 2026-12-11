### Description

If `_Object` is in the inventory of `_Source` or a party inventory accessible to it, it is dropped at its top inventory holder.

### Full Definitions

`call MagicPocketsDrop((GUIDSTRING)_Source, (GUIDSTRING)_Object)`

### Example(s)

```
IF
FlagSet(_TressymTrade_Event_GiveFishToTressym, (CHARACTER)_Player, _)
AND
DB_Players(_Player)
AND
GetItemByTagInInventory("_FISH", _Player, _Fish)
THEN
MagicPocketsDrop(_Player, _Fish);
PROC_SetOnStage(_Fish,0);
```

### See Also

- [SetMagicPocketsFlag](SetMagicPocketsFlag.md)
- [MagicPocketsDropByTemplate](MagicPocketsDropByTemplate.md)
- [MagicPocketsDestroyLocalItemsByTemplate](MagicPocketsDestroyLocalItemsByTemplate.md)
- [MagicPocketsDestroyLocalItemsByTag](MagicPocketsDestroyLocalItemsByTag.md)
- [MagicPocketsMoveTo](MagicPocketsMoveTo.md)
- [MagicPocketsMoveToByTemplate](MagicPocketsMoveToByTemplate.md)
- [MagicPocketsMoveToByTag](MagicPocketsMoveToByTag.md)
- [ClearMagicPocketsFlag](ClearMagicPocketsFlag.md)
- [IsInMagicPockets](../Queries/IsInMagicPockets.md)
- [TaggedItemsGetCountInMagicPockets](../Queries/TaggedItemsGetCountInMagicPockets.md)
- [TemplateGetCountInMagicPockets](../Queries/TemplateGetCountInMagicPockets.md)
- [StatStringGetCountInMagicPockets](../Queries/StatStringGetCountInMagicPockets.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+MagicPocketsDrop)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=MagicPocketsDrop)
- [Source](https://docs.baldursgate3.game/index.php?title=MagicPocketsDrop)
