### Description

Finds up to `_Amount` items that match the tag expression `_Tags` in the inventory of `_Source` and party inventories accessible to them and deletes these objects.

### Further Information

The call ignores objects that were originally Global (but not objects that are made global by entering a global inventory).

### Full Definitions

`call MagicPocketsDestroyLocalItemsByTag((GUIDSTRING)_Source, (STRING)_Tags, (INTEGER)_Amount)`

### Example(s)

```
IF
FlagSet(_Event_RemoveHealingPot,_,_id)
AND
DialogGetInvolvedPlayer(_id,1,_Player)
THEN
MagicPocketsDestroyLocalItemsByTag((CHARACTER)_Player,"_HEALING_POTION",1);
```

### See Also

- [SetMagicPocketsFlag](SetMagicPocketsFlag.md)
- [MagicPocketsDrop](MagicPocketsDrop.md)
- [MagicPocketsDropByTemplate](MagicPocketsDropByTemplate.md)
- [MagicPocketsDestroyLocalItemsByTemplate](MagicPocketsDestroyLocalItemsByTemplate.md)
- [MagicPocketsMoveTo](MagicPocketsMoveTo.md)
- [MagicPocketsMoveToByTemplate](MagicPocketsMoveToByTemplate.md)
- [MagicPocketsMoveToByTag](MagicPocketsMoveToByTag.md)
- [ClearMagicPocketsFlag](ClearMagicPocketsFlag.md)
- [IsInMagicPockets](../Queries/IsInMagicPockets.md)
- [TaggedItemsGetCountInMagicPockets](../Queries/TaggedItemsGetCountInMagicPockets.md)
- [TemplateGetCountInMagicPockets](../Queries/TemplateGetCountInMagicPockets.md)
- [StatStringGetCountInMagicPockets](../Queries/StatStringGetCountInMagicPockets.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+MagicPocketsDestroyLocalItemsByTag)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=MagicPocketsDestroyLocalItemsByTag)
- [Source](https://docs.baldursgate3.game/index.php?title=MagicPocketsDestroyLocalItemsByTag)
