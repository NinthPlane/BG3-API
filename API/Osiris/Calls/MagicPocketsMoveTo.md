### Description

If the `_Item` is in the inventory of `_Source` and party inventories accessible to them, it is moved to the inventory of `_DestinationInventory`. If `_ShowNotification` is 1, a popup will be shown that an item was taken via magic pockets. If `_ClearOriginalOwner` is 1, the original owner will be cleared.

### Full Definitions

`call MagicPocketsMoveTo((GUIDSTRING)_Source, (GUIDSTRING)_Object, (GUIDSTRING)_DestinationInventory, (INTEGER)_ShowNotification, (INTEGER)_ClearOriginalOwner)`

### Example(s)

```
IF
FlagSet(_Beheading_Event_GiveHead, _Player, _)
THEN
MagicPocketsMoveTo(_Player, _Beheading_Head, _Executioner, 1, 1);
```

### See Also

- [SetMagicPocketsFlag](SetMagicPocketsFlag.md)
- [MagicPocketsDrop](MagicPocketsDrop.md)
- [MagicPocketsDropByTemplate](MagicPocketsDropByTemplate.md)
- [MagicPocketsDestroyLocalItemsByTemplate](MagicPocketsDestroyLocalItemsByTemplate.md)
- [MagicPocketsDestroyLocalItemsByTag](MagicPocketsDestroyLocalItemsByTag.md)
- [MagicPocketsMoveToByTemplate](MagicPocketsMoveToByTemplate.md)
- [MagicPocketsMoveToByTag](MagicPocketsMoveToByTag.md)
- [ClearMagicPocketsFlag](ClearMagicPocketsFlag.md)
- [IsInMagicPockets](../Queries/IsInMagicPockets.md)
- [TaggedItemsGetCountInMagicPockets](../Queries/TaggedItemsGetCountInMagicPockets.md)
- [TemplateGetCountInMagicPockets](../Queries/TemplateGetCountInMagicPockets.md)
- [StatStringGetCountInMagicPockets](../Queries/StatStringGetCountInMagicPockets.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+MagicPocketsMoveTo)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=MagicPocketsMoveTo)
- [Source](https://docs.baldursgate3.game/index.php?title=MagicPocketsMoveTo)
