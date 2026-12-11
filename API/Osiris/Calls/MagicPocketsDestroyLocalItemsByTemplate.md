### Description

Finds up to `_Amount` items with the root template `_ItemTemplate` in the inventory of `_Source` and party inventories accessible to them and deletes these objects.

### Further Information

The call ignores objects that were originally Global (but not objects that are made global by entering a global inventory).

### Full Definitions

`call MagicPocketsDestroyLocalItemsByTemplate((GUIDSTRING)_Source, (ITEMROOT)_ItemTemplate, (INTEGER)_Amount)`

### Example(s)

```
QRY
QRY_RemoveLocalItemsByTemplateFromMagicPockets((CHARACTER)_Character,(ITEMROOT)_ItemTemplate,(INTEGER)_Amount)
AND
TemplateGetCountInMagicPockets(_ItemTemplate,_Character,_HaveAmount)
AND
_HaveAmount >= _Amount
THEN
MagicPocketsDestroyLocalItemsByTemplate(_Character,_ItemTemplate,_Amount);
```

### See Also

- [SetMagicPocketsFlag](SetMagicPocketsFlag.md)
- [MagicPocketsDrop](MagicPocketsDrop.md)
- [MagicPocketsDropByTemplate](MagicPocketsDropByTemplate.md)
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

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+MagicPocketsDestroyLocalItemsByTemplate)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=MagicPocketsDestroyLocalItemsByTemplate)
- [Source](https://docs.baldursgate3.game/index.php?title=MagicPocketsDestroyLocalItemsByTemplate)
