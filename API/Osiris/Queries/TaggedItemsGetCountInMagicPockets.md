### Description

Returns the number of items that fit the tag expression `_Tags` in the inventory of `_Source` or any party inventories accessible to them (including camp chests) as `_Amount`.

### Full Definitions

`query TaggedItemsGetCountInMagicPockets((STRING)_Tags, (GUIDSTRING)_Source, [out](INTEGER)_Amount)`

### Example(s)

```
IF
UseStarted(_Player,_DirtMound)
AND
DB_ShovelArea(_DirtMound,_)
AND
NOT DB_Shovelling_Mound(_,_,_DirtMound,_)
AND
TaggedItemsGetCountInMagicPockets("_SHOVEL",_Player,_Count)
AND
_Count > 0
AND
IsTagged(_Player,(TAG)_WILDSHAPE,0)
THEN
UseSpell(_Player,"Target_Dig",_DirtMound);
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
- [TemplateGetCountInMagicPockets](TemplateGetCountInMagicPockets.md)
- [StatStringGetCountInMagicPockets](StatStringGetCountInMagicPockets.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TaggedItemsGetCountInMagicPockets)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TaggedItemsGetCountInMagicPockets)
- [Source](https://docs.baldursgate3.game/index.php?title=TaggedItemsGetCountInMagicPockets)
