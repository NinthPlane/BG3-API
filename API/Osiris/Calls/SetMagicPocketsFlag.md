### Description

Sets the `_Flag` on the `_Source` and any character who has access to its inventory via magic pockets.

### Further Information

This call expects an object flag.

### Full Definitions

`call SetMagicPocketsFlag((GUIDSTRING)_Source, (FLAG)_Flag, (INTEGER)_SendFlagSetEventsIfChanged)`

### Example(s)

```
IF
AddedTo(_Item,_Owner, _)
AND
DB_HasItemEvent((ITEM)_Item,_Event)
AND
Exists(_Item,1)
THEN
SetOnStage(_Item,1);
SetMagicPocketsFlag(_Owner,_Flag,1);
```

### See Also

- [MagicPocketsDrop](MagicPocketsDrop.md)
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

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetMagicPocketsFlag)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetMagicPocketsFlag)
- [Source](https://docs.baldursgate3.game/index.php?title=SetMagicPocketsFlag)
