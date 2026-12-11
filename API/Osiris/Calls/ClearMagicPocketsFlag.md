### Description

Clears the `_Flag` on the `_Source` and any character who has access to its inventory via magic pockets.

### Full Definitions

`call ClearMagicPocketsFlag((GUIDSTRING)_Source, (FLAG)_Flag, (INTEGER)_SendFlagClearEventsIfChanged)`

### Example(s)

```
IF
RemovedFrom(_Item,_Owner)
AND
DB_HasItemEvent((ITEM)_Item,_Event)
THEN
ClearMagicPocketsFlag(_Owner, _Flag, 1);
```

### See Also

- [SetMagicPocketsFlag](SetMagicPocketsFlag.md)
- [MagicPocketsDrop](MagicPocketsDrop.md)
- [MagicPocketsDropByTemplate](MagicPocketsDropByTemplate.md)
- [MagicPocketsDestroyLocalItemsByTemplate](MagicPocketsDestroyLocalItemsByTemplate.md)
- [MagicPocketsDestroyLocalItemsByTag](MagicPocketsDestroyLocalItemsByTag.md)
- [MagicPocketsMoveTo](MagicPocketsMoveTo.md)
- [MagicPocketsMoveToByTemplate](MagicPocketsMoveToByTemplate.md)
- [MagicPocketsMoveToByTag](MagicPocketsMoveToByTag.md)
- [IsInMagicPockets](../Queries/IsInMagicPockets.md)
- [TaggedItemsGetCountInMagicPockets](../Queries/TaggedItemsGetCountInMagicPockets.md)
- [TemplateGetCountInMagicPockets](../Queries/TemplateGetCountInMagicPockets.md)
- [StatStringGetCountInMagicPockets](../Queries/StatStringGetCountInMagicPockets.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ClearMagicPocketsFlag)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ClearMagicPocketsFlag)
- [Source](https://docs.baldursgate3.game/index.php?title=ClearMagicPocketsFlag)
