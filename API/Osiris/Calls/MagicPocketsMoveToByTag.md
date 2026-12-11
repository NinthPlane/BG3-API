### Description

Finds `_Amount` of items that matches the tag expression `_Tags` in the inventory of `_Source` and party inventories accessible to them and moves them to the inventory of `_DestinationInventory`. If `_ShowNotification` is 1, a popup will be shown that an item was taken via magic pockets. If `_ClearOriginalOwner` is 1, the original owner will be cleared.

### Full Definitions

`call MagicPocketsMoveToByTag((GUIDSTRING)_Source, (STRING)_Tags, (INTEGER)_Amount, (GUIDSTRING)_DestinationInventory, (INTEGER)_ShowNotification, (INTEGER)_ClearOriginalOwner)`

### Example(s)

```
IF
FlagSet(_Elfsong_Event_GivingPotion, _Player, _)
AND
DB_Players((CHARACTER)_Player)
THEN
MagicPocketsMoveToByTag(_Player, "_HEALING_POTION", 1, _Elfsong_Exterior_Patron, 0, 1);
```

### See Also

- [SetMagicPocketsFlag](SetMagicPocketsFlag.md)
- [MagicPocketsDrop](MagicPocketsDrop.md)
- [MagicPocketsDropByTemplate](MagicPocketsDropByTemplate.md)
- [MagicPocketsDestroyLocalItemsByTemplate](MagicPocketsDestroyLocalItemsByTemplate.md)
- [MagicPocketsDestroyLocalItemsByTag](MagicPocketsDestroyLocalItemsByTag.md)
- [MagicPocketsMoveTo](MagicPocketsMoveTo.md)
- [MagicPocketsMoveToByTemplate](MagicPocketsMoveToByTemplate.md)
- [ClearMagicPocketsFlag](ClearMagicPocketsFlag.md)
- [IsInMagicPockets](../Queries/IsInMagicPockets.md)
- [TaggedItemsGetCountInMagicPockets](../Queries/TaggedItemsGetCountInMagicPockets.md)
- [TemplateGetCountInMagicPockets](../Queries/TemplateGetCountInMagicPockets.md)
- [StatStringGetCountInMagicPockets](../Queries/StatStringGetCountInMagicPockets.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+MagicPocketsMoveToByTag)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=MagicPocketsMoveToByTag)
- [Source](https://docs.baldursgate3.game/index.php?title=MagicPocketsMoveToByTag)
